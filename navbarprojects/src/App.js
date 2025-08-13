import Navbar from './Components/Navbar';
import './Components/Navbar.css';


function App() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: "2rem" }}>
        <h1>Welcome to My Website</h1>
        <p>This is a simple React navbar example.</p>
      </main>
    </div>
  );
}

export default App;
