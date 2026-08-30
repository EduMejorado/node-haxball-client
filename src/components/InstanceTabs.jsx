import { useEffect, useMemo, useRef, useState } from 'react';

function createInstance(id, number) {
  const url = new URL('./instance.html', window.location.href);
  url.search = '';
  url.searchParams.set('instance', id);
  url.hash = '/';
  return { id, number, name: `Instance ${number}`, src: url.toString() };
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
  const nextInstanceId = useRef(2);
  const tabRefs = useRef({});
  const activeInstance = useMemo(
    () => instances.find((instance) => instance.id === activeInstanceId) || instances[0],
    [activeInstanceId, instances],
  );

  useEffect(() => {
    tabRefs.current[activeInstanceId]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
  }, [activeInstanceId]);

  useEffect(() => {
    const handleInstanceMessage = (event) => {
      const isKnownInstance = instances.some((instance) => document.getElementById(`instance-panel-${instance.id}`)?.contentWindow === event.source);
      if (!isKnownInstance) return;

      if (event.data?.type === 'node-haxball:fullscreen-state') {
        setIsBarCollapsed(Boolean(event.data.fullscreen));
        return;
      }

      if (event.data?.type !== 'node-haxball:theme-variables') return;
      Object.entries(event.data.variables || {}).forEach(([key, value]) => {
        if (key.startsWith('--') && typeof value === 'string') document.documentElement.style.setProperty(key, value);
      });
    };
    window.addEventListener('message', handleInstanceMessage);
    return () => window.removeEventListener('message', handleInstanceMessage);
  }, [instances]);

  useEffect(() => {
    if (typeof window.nw === 'undefined') return undefined;
    const win = window.nw.Window.get();
    const collapse = () => setIsBarCollapsed(true);
    const expand = () => setIsBarCollapsed(false);
    win.on('enter-fullscreen', collapse);
    win.on('leave-fullscreen', expand);
    return () => {
      win.removeListener('enter-fullscreen', collapse);
      win.removeListener('leave-fullscreen', expand);
    };
  }, []);

  const addInstance = () => {
    const number = getAvailableInstanceNumber(instances);
    const instance = createInstance(nextInstanceId.current++, number);
    setInstances((current) => [...current, instance]);
    setActiveInstanceId(instance.id);
  };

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

  const openHudEditor = () => {
    const frame = document.getElementById(`instance-panel-${activeInstance.id}`);
    frame?.contentWindow?.postMessage({ type: 'node-haxball:open-hud-editor' }, '*');
  };

  return (
    <div className={`instance-tabs${isBarCollapsed ? ' instance-tabs--collapsed' : ''}`}>
      <header className="instance-tabs__bar">
        <div className="instance-tabs__brand" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <rect x="4" y="5" width="13" height="13" rx="3" />
            <path d="M8 5V4a2 2 0 0 1 2-2h8a4 4 0 0 1 4 4v8a2 2 0 0 1-2 2h-3" />
          </svg>
          <span>Instances</span>
        </div>
        <div className="instance-tabs__list" role="tablist" aria-label="Game instances">
          {instances.map((instance) => {
            const isActive = instance.id === activeInstance.id;
            return (
              <div ref={(element) => { tabRefs.current[instance.id] = element; }} className={`instance-tabs__tab${isActive ? ' active' : ''}`} key={instance.id}>
                <button
                  className="instance-tabs__select"
                  id={`instance-tab-${instance.id}`}
                  role="tab"
                  aria-controls={`instance-panel-${instance.id}`}
                  aria-selected={isActive}
                  onClick={() => setActiveInstanceId(instance.id)}
                >
                  <span className="instance-tabs__status" aria-hidden="true" />
                  <svg className="instance-tabs__game-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 8h8a5 5 0 0 1 4.8 3.6l1 3.5a3 3 0 0 1-5.2 2.7L15 16h-6l-1.6 1.8a3 3 0 0 1-5.2-2.7l1-3.5A5 5 0 0 1 8 8Z" />
                    <path d="M7 11v4M5 13h4M16.5 12h.01M18.5 14h.01" />
                  </svg>
                  <span className="instance-tabs__name">{instance.name}</span>
                </button>
                {instances.length > 1 && <button className="instance-tabs__close" aria-label={`Close ${instance.name}`} title={`Close ${instance.name}`} onClick={() => closeInstance(instance.id)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg>
                </button>}
              </div>
            );
          })}
        </div>
        <div className="instance-tabs__actions">
          <span className="instance-tabs__count" aria-live="polite" aria-label={`${instances.length} game instances open`}><strong>{instances.length}</strong><span>open</span></span>
          <button className="instance-tabs__add" aria-label="Open another game instance" title="Open another game instance" onClick={addInstance}><span aria-hidden="true">+</span></button>
          <button className="instance-tabs__hud" aria-label="Open HUD editor in active instance" title="HUD Editor" onClick={openHudEditor}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="4" width="8" height="6" rx="1" />
              <rect x="13" y="4" width="8" height="10" rx="1" />
              <rect x="3" y="12" width="8" height="8" rx="1" />
              <rect x="13" y="16" width="8" height="4" rx="1" />
            </svg>
          </button>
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
          />
        ))}
      </main>
    </div>
  );
}
