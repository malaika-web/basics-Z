import PersonDetail  from "./PersonDetail";
import Section from "./section";
function App() {
  return (
    <div>
      <h1>Hello, World!</h1>
      <PersonDetail fullName="Malaika javed" age={30} city="peshawer" />
      <PersonDetail fullName="bilala javed" age={25} city="karachi" />
      
      <Section>
        <PersonDetail fullName="Malika" age={19} city="peshawer" />
      </Section>

      <Section>
        <PersonDetail fullName="bilal" age={20} city="islamabad" />
      </Section>
      <Section>
        <h1>done by me malaika 😊👏</h1>
      </Section>
    </div>
  );
}

export default App;



