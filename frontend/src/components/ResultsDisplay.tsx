import React from 'react';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: string;
}

interface ResultsDisplayProps {
  results: {
    menuItems: MenuItem[];
  };
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
  if (!results || !results.menuItems || results.menuItems.length === 0) {
    return <div className="no-results">No menu items found.</div>;
  }

  return (
    <div className="results-container">
      <h2>Extracted Menu Items</h2>
      <div className="table-container">
        <table className="menu-items-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {results.menuItems.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.description}</td>
                <td>{item.price}</td>
                <td>{item.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResultsDisplay;