import { useMemo, useRef, useState } from 'react';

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
  const nextInstanceId = useRef(2);
  const activeInstance = useMemo(
    () => instances.find((instance) => instance.id === activeInstanceId) || instances[0],
    [activeInstanceId, instances],
  );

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
    <div className="instance-tabs">
      <header className="instance-tabs__bar">
        <div className="instance-tabs__list" role="tablist" aria-label="Game instances">
          {instances.map((instance) => {
            const isActive = instance.id === activeInstance.id;
            return (
              <div className={`instance-tabs__tab${isActive ? ' active' : ''}`} key={instance.id}>
                <button
                  id={`instance-tab-${instance.id}`}
                  role="tab"
                  aria-controls={`instance-panel-${instance.id}`}
                  aria-selected={isActive}
                  onClick={() => setActiveInstanceId(instance.id)}
                >
                  {instance.name}
                </button>
                <button className="instance-tabs__close" aria-label={`Close ${instance.name}`} disabled={instances.length === 1} onClick={() => closeInstance(instance.id)}>×</button>
              </div>
            );
          })}
        </div>
        <div className="instance-tabs__actions">
          <button className="instance-tabs__add" aria-label="Open another game instance" title="Open another game instance" onClick={addInstance}>+</button>
          <button className="instance-tabs__hud" aria-label="Open HUD editor in active instance" title="HUD Editor" onClick={openHudEditor}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="4" width="8" height="6" rx="1" />
              <rect x="13" y="4" width="8" height="10" rx="1" />
              <rect x="3" y="12" width="8" height="8" rx="1" />
              <rect x="13" y="16" width="8" height="4" rx="1" />
            </svg>
          </button>
          <span className="instance-tabs__count" aria-live="polite" aria-label={`${instances.length} game instances open`}>{instances.length}</span>
        </div>
      </header>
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
