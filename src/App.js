import logo from './logo.svg';
import './App.css';


function App() {
  return (
    <div className="App">

    <h1>Operation Bulletins</h1>

    <div className="table-container1">

      <table className="custom-table">
        <thead>
          <th>#</th>
          <th>Style No</th>
          <th>Date</th>
          <th>Reference</th>
          <th>Picture</th>
          <th>Product Type</th>
          <th>Buyer</th>
          <th>Status</th>
          <th>Actions</th>
        </thead>
        <tbody>
          <td>1</td>
          <td>12345</td>
          <td>2026.10.24</td>
          <td>5684fd</td>
          <td><div className="img-placeholder"></div></td>
          <td>GAP</td>
          <td>Perera</td>
          <td>Planned</td>
          <td className="actions">
            <button title="View">👁️</button>
            <button title="Edit">✏️</button>
            <button title="Delete">🗑️</button>
          </td>
        </tbody>
      </table>
    </div>

<br></br>
    <div className="table-container2">

    <table className="custom-table">
        <thead>
          <th>#</th>
          <th>Section</th>
          <th>Machine Type</th>
          <th>Operation</th>
          <th>Attachment</th>
          <th>Frequency</th>
          <th>Special Instruction</th>
          <th>SAM</th>
          <th>Traget</th>
          <th>Manual Time</th>
          <th>Machining Time</th>
          <th>Thread Type</th>
          <th>Seam Type</th>
          <th>Seam Length (cm)</th>
          <th>Needle Size</th>
          <th>Use Frequency</th>
          <th>Total Thread</th>
        </thead>
        <tbody>
          <td>1</td>
          <td>Assembly</td>
          <td>FL-FS</td>
          <td>5 BARICK</td>
          <td>Bottom hem 1/4 folder</td>
          <td>1</td>
          <td>cd cd</td>
          <td>0.3000</td>
          <td>200.000</td>
          <td>N/A</td>
          <td>0.30</td>
          <td>DTM</td>
          <td>sdsd</td>
          <td>1,0000</td>
          <td>12</td>
          <td>No</td>
          <td>4,0000</td>
        </tbody>
      </table>
    </div>

<br></br>

<h1>Operation Bulletin Line Balancing</h1>

<div className="table-container3">

      <table className="custom-table">
        <thead>
          <th>Reference Name </th>
          <th>Assign Line</th>
          <th>Action</th>
        </thead>
        <tbody>
          <td>12345gfd</td>
          <td>2 Lines</td>
          <td className="actions">
            <button title="View">👁️</button>
            <button title="Edit">✏️</button>
            <button title="Delete">🗑️</button>
          </td>
        </tbody>
      </table>
    </div>

    </div>
  );
}

export default App;
