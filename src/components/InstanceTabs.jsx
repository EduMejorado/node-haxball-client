import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

function createInstance(id, number, route = '/') {
  const url = new URL('./instance.html', window.location.href);
  url.search = '';
  url.searchParams.set('instance', id);
  url.hash = route;
  return { id, number, name: `Instance ${number}`, src: url.toString() };
}

// Tells a tab whether it is the one on screen (plugins read it as app.instance.active).
function postActiveState(instanceId, active) {
  const frame = document.getElementById(`instance-panel-${instanceId}`);
  frame?.contentWindow?.postMessage({ type: 'node-haxball:instance-active', active }, '*');
}

function getAvailableInstanceNumber(instances) {
  const usedNumbers = new Set(instances.map((instance) => instance.number));
  let number = 1;
  while (usedNumbers.has(number)) number += 1;
  return number;
}

export default function InstanceTabs() {
  const [instances, setInstances] = useState(() => [createInstance(1, 1)]);
  const [activeInstanceId, setActiveInstanceId] = useState(1);
  const [isBarCollapsed, setIsBarCollapsed] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const nextInstanceId = useRef(2);
  const keepBarVisibleUntilRef = useRef(0);
  const tabRefs = useRef({});
  const infoRef = useRef(null);
  const activeInstance = useMemo(
    () => instances.find((instance) => instance.id === activeInstanceId) || instances[0],
    [activeInstanceId, instances],
  );

  const activateRelativeInstance = useCallback((offset) => {
    setActiveInstanceId((currentId) => {
      const currentIndex = Math.max(0, instances.findIndex((instance) => instance.id === currentId));
      const nextIndex = (currentIndex + offset + instances.length) % instances.length;
      return instances[nextIndex].id;
    });
  }, [instances]);

  const activateInstanceAt = useCallback((index) => {
    if (instances[index]) setActiveInstanceId(instances[index].id);
  }, [instances]);

  useEffect(() => {
    tabRefs.current[activeInstanceId]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    instances.forEach((instance) => postActiveState(instance.id, instance.id === activeInstanceId));
  }, [activeInstanceId, instances]);

  useEffect(() => {
    if (!isInfoOpen) return undefined;
    const closeInfo = (event) => {
      if (event.type === 'keydown' && event.key !== 'Escape') return;
      if (event.type === 'pointerdown' && infoRef.current?.contains(event.target)) return;
      setIsInfoOpen(false);
    };
    document.addEventListener('pointerdown', closeInfo);
    document.addEventListener('keydown', closeInfo);
    return () => {
      document.removeEventListener('pointerdown', closeInfo);
      document.removeEventListener('keydown', closeInfo);
    };
  }, [isInfoOpen]);

  useEffect(() => {
    const handleInstanceMessage = (event) => {
      const isKnownInstance = instances.some((instance) => document.getElementById(`instance-panel-${instance.id}`)?.contentWindow === event.source);
      // Native menu items run in this window's context, so their messages come from here.
      const fromNativeMenu = event.source === window && event.data?.type === 'node-haxball:open-instance';
      if (!isKnownInstance && !fromNativeMenu) return;

      if (event.data?.type === 'node-haxball:fullscreen-state') {
        sessionStorage.setItem('hc_fullscreen_active', event.data.fullscreen ? '1' : '0');
        if (event.data.displayMode) sessionStorage.setItem('hc_fullscreen_mode', event.data.displayMode);
        if (event.data.fullscreen && Date.now() < keepBarVisibleUntilRef.current) return;
        setIsBarCollapsed(Boolean(event.data.fullscreen));
        return;
      }

      if (event.data?.type === 'node-haxball:instance-shortcut') {
        if (event.data.action === 'next') activateRelativeInstance(1);
        if (event.data.action === 'previous') activateRelativeInstance(-1);
        if (event.data.action === 'select') activateInstanceAt(event.data.index);
        return;
      }

      if (event.data?.type === 'node-haxball:open-instance') {
        const route = String(event.data.route || '');
        if (/^\/JoinRoom\/[^/?#]+$/.test(route)) openInstanceRef.current?.(route);
        return;
      }

      if (event.data?.type !== 'node-haxball:theme-variables') return;
      Object.entries(event.data.variables || {}).forEach(([key, value]) => {
        if (key.startsWith('--') && typeof value === 'string') document.documentElement.style.setProperty(key, value);
      });
    };
    window.addEventListener('message', handleInstanceMessage);
    return () => window.removeEventListener('message', handleInstanceMessage);
  }, [activateInstanceAt, activateRelativeInstance, instances]);

  useEffect(() => {
    const handleInstanceShortcut = (event) => {
      if (event.key === 'F11') {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (!event.ctrlKey || event.altKey || event.metaKey || event.repeat) return;
      if (event.key === 'Tab') {
        event.preventDefault();
        activateRelativeInstance(event.shiftKey ? -1 : 1);
        return;
      }
      if (/^[1-9]$/.test(event.key)) {
        event.preventDefault();
        activateInstanceAt(Number(event.key) - 1);
      }
    };
    window.addEventListener('keydown', handleInstanceShortcut, true);
    return () => window.removeEventListener('keydown', handleInstanceShortcut, true);
  }, [activateInstanceAt, activateRelativeInstance]);

  useEffect(() => {
    if (typeof window.nw === 'undefined') return undefined;
    const win = window.nw.Window.get();
    const collapse = () => {
      sessionStorage.setItem('hc_fullscreen_active', '1');
      if (sessionStorage.getItem('hc_fullscreen_mode') === 'windowed') sessionStorage.setItem('hc_fullscreen_mode', 'borderless');
      if (Date.now() < keepBarVisibleUntilRef.current) return;
      setIsBarCollapsed(true);
    };
    const expand = () => {
      sessionStorage.setItem('hc_fullscreen_active', '0');
      sessionStorage.setItem('hc_fullscreen_mode', 'windowed');
      setIsBarCollapsed(false);
    };
    win.on('enter-fullscreen', collapse);
    win.on('leave-fullscreen', expand);
    return () => {
      win.removeListener('enter-fullscreen', collapse);
      win.removeListener('leave-fullscreen', expand);
    };
  }, []);

  const addInstance = (route = '/') => {
    keepBarVisibleUntilRef.current = Date.now() + 3000;
    const number = getAvailableInstanceNumber(instances);
    const instance = createInstance(nextInstanceId.current++, number, route);
    setInstances((current) => [...current, instance]);
    setActiveInstanceId(instance.id);
  };
  // "Open in new instance" from a room list arrives as a message, handled in an effect above.
  const openInstanceRef = useRef(null);
  useEffect(() => { openInstanceRef.current = addInstance; });

  const closeInstance = (instanceId) => {
    if (instances.length === 1) return;
    const closingIndex = instances.findIndex((instance) => instance.id === instanceId);
    const remainingInstances = instances.filter((instance) => instance.id !== instanceId);
    setInstances(remainingInstances);
    if (activeInstanceId === instanceId) {
      const nextActiveIndex = Math.min(closingIndex, remainingInstances.length - 1);
      setActiveInstanceId(remainingInstances[nextActiveIndex].id);
    }
  };

  return (
    <div className={`instance-tabs${isBarCollapsed ? ' instance-tabs--collapsed' : ''}`}>
      <header className="instance-tabs__bar">
        <div className="instance-tabs__info" ref={infoRef}>
          <button className="instance-tabs__appmark" aria-label="About node haxball client" aria-expanded={isInfoOpen} aria-controls="instance-app-info" onClick={() => setIsInfoOpen((open) => !open)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
          </button>
          {isInfoOpen && (
            <aside className="instance-tabs__info-card" id="instance-app-info" role="tooltip">
              <strong>node haxball client</strong>
              <p>A desktop HaxBall client built with React, Vite, NW.js, and node-haxball, with multiple instances and extended game tools.</p>
              <dl>
                <div><dt>Version</dt><dd>{window.nw?.App?.manifest?.version || '-'}</dd></div>
                <div><dt>Author</dt><dd>wxyz-abcd</dd></div>
                <div><dt>License</dt><dd>MIT</dd></div>
              </dl>
              <p className="instance-tabs__info-credits">Contributors: fran9, magga, captain tekla, envvenena, francisco, tutu, enso, yves, and abc.</p>
              <a href="https://github.com/wxyz-abcd/node-haxball-client" target="_blank" rel="noreferrer">GitHub repository</a>
            </aside>
          )}
        </div>
        <div className="instance-tabs__list" role="tablist" aria-label="Game instances">
          {instances.map((instance, index) => {
            const isActive = instance.id === activeInstance.id;
            return (
              <div ref={(element) => { tabRefs.current[instance.id] = element; }} className={`instance-tabs__tab${isActive ? ' active' : ''}`} key={instance.id}>
                <button
                  className="instance-tabs__select"
                  id={`instance-tab-${instance.id}`}
                  role="tab"
                  aria-controls={`instance-panel-${instance.id}`}
                  aria-selected={isActive}
                  title={`${instance.name}${index < 9 ? ` (Ctrl+${index + 1})` : ''}`}
                  onClick={() => setActiveInstanceId(instance.id)}
                >
                  <svg className="instance-tabs__ball-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="7.5" />
                    <circle cx="12" cy="12" r="2" />
                    <path d="M12 4.5V10M5.6 8.2l4.7 2.7M5.6 15.8l4.7-2.7M18.4 15.8l-4.7-2.7M18.4 8.2l-4.7 2.7" />
                  </svg>
                  <span className="instance-tabs__name">{instance.name}</span>
                </button>
                <button className="instance-tabs__close" aria-label={`Close ${instance.name}`} title={instances.length > 1 ? `Close ${instance.name}` : 'At least one instance must remain open'} disabled={instances.length === 1} onClick={() => closeInstance(instance.id)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg>
                </button>
              </div>
            );
          })}
        </div>
        <div className="instance-tabs__actions">
          <button className="instance-tabs__add" aria-label="Open another game instance" title="Open another game instance" onClick={() => addInstance()}><span aria-hidden="true">+</span></button>
          <button className="instance-tabs__collapse" aria-label="Hide instance bar" title="Hide instance bar" onClick={() => setIsBarCollapsed(true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </button>
        </div>
      </header>
      <button className="instance-tabs__reveal" aria-label="Show instance bar" title="Show instance bar" onClick={() => setIsBarCollapsed(false)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 15 6-6 6 6" /></svg>
        <span>{instances.length}</span>
      </button>
      <main className="instance-tabs__content">
        {instances.map((instance) => (
          <iframe
            id={`instance-panel-${instance.id}`}
            className={instance.id === activeInstance.id ? 'active' : ''}
            key={instance.id}
            src={instance.src}
            title={instance.name}
            aria-labelledby={`instance-tab-${instance.id}`}
            aria-hidden={instance.id !== activeInstance.id}
            onLoad={() => postActiveState(instance.id, instance.id === activeInstance.id)}
          />
        ))}
      </main>
    </div>
  );
}
