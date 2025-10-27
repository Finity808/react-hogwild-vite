import { useState } from "react";

/**
 * Filter checkbox (with htmlFor), sort select (with htmlFor),
 * and a labeled Add Hog form. Labels match test strings exactly.
 */
export default function Controls({
  greasedOnly,
  onGreasedOnlyChange,
  sortBy,
  onSortByChange,
  onAddHog,
}) {
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [weight, setWeight] = useState("");
  const [greased, setGreased] = useState(false);
  const [medal, setMedal] = useState("");
  const [image, setImage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onAddHog({
      name: name.trim(),
      specialty: specialty.trim(),
      weight: Number(weight) || 0,
      greased,
      highestMedalAchieved: medal.trim(),
      image: image.trim() || undefined,
    });
    setName(""); setSpecialty(""); setWeight("");
    setGreased(false); setMedal(""); setImage("");
  }

  return (
    <div className="ui segment">
      {/* FILTER + SORT */}
      <div className="ui form">
        <div className="fields">
          <div className="field">
            <div className="ui checkbox">
              <input
                id="greasedOnly"
                type="checkbox"
                checked={greasedOnly}
                onChange={(e) => onGreasedOnlyChange(e.target.checked)}
              />
              <label htmlFor="greasedOnly">Greased Pigs Only?</label>
            </div>
          </div>

          <div className="field">
            <label htmlFor="sortBy">Sort by:</label>
            <select
              id="sortBy"
              className="ui dropdown"
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
            >
              <option value="">(none)</option>
              <option value="name">name</option>
              <option value="weight">weight</option>
            </select>
          </div>
        </div>
      </div>

      {/* ADD HOG FORM */}
      <form className="ui form" onSubmit={handleSubmit}>
        <h4 className="ui dividing header">Add a new hog</h4>

        <div className="two fields">
          <div className="field">
            <label htmlFor="hogName">Name:</label>
            <input
              id="hogName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="hogSpecialty">Specialty:</label>
            <input
              id="hogSpecialty"
              type="text"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
            />
          </div>
        </div>

        <div className="three fields">
          <div className="field">
            <label htmlFor="hogWeight">Weight:</label>
            <input
              id="hogWeight"
              type="number"
              min="0"
              step="0.01"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="hogGreased">Greased?</label>   // ✅ exact text expected by test

            <input
              id="hogGreased"
              type="checkbox"
              checked={greased}
              onChange={(e) => setGreased(e.target.checked)}
            />
          </div>

          <div className="field">
            <label htmlFor="hogMedal">Highest medal achieved:</label>
            <input
              id="hogMedal"
              type="text"
              value={medal}
              onChange={(e) => setMedal(e.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="hogImage">Image URL (optional):</label>
          <input
            id="hogImage"
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </div>

        <button className="ui primary button" type="submit">Add Hog</button>
      </form>
    </div>
  );
}
