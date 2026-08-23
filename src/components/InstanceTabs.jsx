import { useMemo, useRef, useState } from 'react';

const MAX_INSTANCES = 2;

function createInstance(id) {
  const url = new URL('./instance.html', window.location.href);
  url.search = '';
  url.searchParams.set('instance', id);
  url.hash = '/';
  return { id, name: `Instance ${id}`, src: url.toString() };
}

export default function InstanceTabs() {
  const [instances, setInstances] = useState(() => [createInstance(1)]);
  const [activeInstanceId, setActiveInstanceId] = useState(1);
  const nextInstanceId = useRef(2);
  const canAddInstance = instances.length < MAX_INSTANCES;
  const activeInstance = useMemo(
    () => instances.find((instance) => instance.id === activeInstanceId) || instances[0],
    [activeInstanceId, instances],
  );

  const addInstance = () => {
    if (!canAddInstance) return;
    const instance = createInstance(nextInstanceId.current++);
    setInstances((current) => [...current, instance]);
    setActiveInstanceId(instance.id);
  };

  const closeInstance = (instanceId) => {
    if (instances.length === 1) return;
    const remainingInstances = instances.filter((instance) => instance.id !== instanceId);
    setInstances(remainingInstances);
    if (activeInstanceId === instanceId) setActiveInstanceId(remainingInstances[0].id);
  };

  return (
    <div className="instance-tabs">
      <header className="instance-tabs__bar">
        <div className="instance-tabs__list" role="tablist" aria-label="Game instances">
          {instances.map((instance) => {
            const isActive = instance.id === activeInstance.id;
            return (
              <div className={`instance-tabs__tab${isActive ? ' active' : ''}`} key={instance.id}>
                <button role="tab" aria-selected={isActive} onClick={() => setActiveInstanceId(instance.id)}>
                  {instance.name}
                </button>
                <button className="instance-tabs__close" aria-label={`Close ${instance.name}`} disabled={instances.length === 1} onClick={() => closeInstance(instance.id)}>×</button>
              </div>
            );
          })}
          <button className="instance-tabs__add" aria-label="Open another game instance" title="Open another game instance" disabled={!canAddInstance} onClick={addInstance}>+</button>
        </div>
        <span className="instance-tabs__count">{instances.length}/{MAX_INSTANCES}</span>
      </header>
      <main className="instance-tabs__content">
        {instances.map((instance) => (
          <iframe
            className={instance.id === activeInstance.id ? 'active' : ''}
            key={instance.id}
            src={instance.src}
            title={instance.name}
          />
        ))}
      </main>
    </div>
  );
}
