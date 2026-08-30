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

  return (
    <div className={`instance-tabs${isBarCollapsed ? ' instance-tabs--collapsed' : ''}`}>
      <header className="instance-tabs__bar">
        <div className="instance-tabs__appmark" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8.5" />
            <path d="m12 8.2 3.6 2.6-1.4 4.2H9.8l-1.4-4.2L12 8.2ZM12 3.5v4.7M4.2 9.4l4.2 1.4M6.9 18.8l2.9-3.8M17.1 18.8 14.2 15M19.8 9.4l-4.2 1.4" />
          </svg>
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
          <button className="instance-tabs__add" aria-label="Open another game instance" title="Open another game instance" onClick={addInstance}><span aria-hidden="true">+</span></button>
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
