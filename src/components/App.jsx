import { useMemo, useState } from "react";
import Nav from "./Nav";
import Controls from "./Controls";
import HogList from "./HogList";
import hogData from "../porkers_data.js";
 // ← your file lives in this folder

export default function App() {
	
  // give each hog a stable id
  const [hogs, setHogs] = useState(hogData.map((h, i) => ({ id: h.id ?? i, ...h })));
  const [greasedOnly, setGreasedOnly] = useState(false);
  const [sortBy, setSortBy] = useState(""); // "", "name", "weight"
  const [hiddenIds, setHiddenIds] = useState(() => new Set());

  const visibleHogs = useMemo(() => {
    let list = hogs.filter(h => !hiddenIds.has(h.id));
    if (greasedOnly) list = list.filter(h => !!h.greased);

    if (sortBy === "name") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "weight") {
      list = [...list].sort((a, b) => (a.weight ?? 0) - (b.weight ?? 0));
    }
    return list;
  }, [hogs, greasedOnly, sortBy, hiddenIds]);

  function handleToggleHide(id) {
    setHiddenIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function handleAddHog(newHog) {
    const nextId = Math.max(-1, ...hogs.map(h => Number(h.id))) + 1;
    setHogs(prev => [{ id: nextId, ...newHog }, ...prev]);
  }

  return (
    <div className="ui container" style={{ paddingBottom: 24 }}>
      <Nav />
      <Controls
        greasedOnly={greasedOnly}
        onGreasedOnlyChange={setGreasedOnly}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        onAddHog={handleAddHog}
      />
      <HogList hogs={visibleHogs} onToggleHide={handleToggleHide} />
    </div>
  );
}
