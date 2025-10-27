import HogCard from "./HogCard";

/** Semantic grid container for hog cards */
export default function HogList({ hogs, onToggleHide }) {
  return (
    <div className="ui grid container">
      {hogs.map((hog) => (
        <div key={hog.id} className="ui eight wide column">
          <HogCard hog={hog} onToggleHide={() => onToggleHide(hog.id)} />
        </div>
      ))}
    </div>
  );
}
