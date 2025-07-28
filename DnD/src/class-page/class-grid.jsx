import ClassBox from "./class-box.jsx";

function ClassGrid({ classes, abilityScores }) {

  return (
    <div className="class-grid">
      {classes.map((classItem) => (
        <ClassBox key={classItem.id} class_={classItem} abilityScores={abilityScores} />
      ))}
    </div>
  );
}

export default ClassGrid;