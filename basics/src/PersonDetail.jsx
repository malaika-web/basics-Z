import Fullnm from "./Fullnm";
function PersonDetail({fullName, age, city}) {
  return (
    <div>
      <Fullnm fullName={fullName} />
      <h3>Age: {age}</h3>
      <h3>City: {city}</h3>
    </div>
  );
}
export default PersonDetail;    



