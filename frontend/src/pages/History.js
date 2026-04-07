import Header from '../components/Header';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE from "../api";

function History({ farmerData }) {

  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {

    setIsLoading(true);

    try {

      const farmerId = localStorage.getItem("farmer_id");

      const response = await fetch(`${API_BASE}/history/${farmerId}`);

      const data = await response.json();

      setHistory(data);

    } catch (error) {

      console.error("Failed to fetch history", error);

    }

    setIsLoading(false);

  };

  return (
    <div data-testid="history-page">

      <Header farmerName={farmerData.name} />

      <div style={{ padding: '2rem 3rem' }}>

        <div className="card">

          <div className="card-header">

            <span className="card-icon">📜</span>

            <div>
              <h2 className="card-title">Recommendation History</h2>
              <p className="card-subtitle">
                Your past crop recommendations and decisions
              </p>
            </div>

          </div>

          {isLoading ? (

            <div style={{ textAlign: 'center', padding: '3rem' }}>
              <div style={{ fontSize: '3rem' }}>⏳</div>
              <p>Loading history...</p>
            </div>

          ) : history.length > 0 ? (

            <table className="history-table">

              <thead>
                <tr>
                  <th>Date</th>
                  <th>District</th>
                  <th>Season</th>
                  <th>Soil Type</th>
                  <th>Recommended Crop</th>
                </tr>
              </thead>

              <tbody>

                {history.map((record, index) => (

                  <tr key={index}>

                    <td>
                      {record.timestamp ?
                        new Date(record.timestamp).toLocaleDateString()
                        : "-"
                      }
                    </td>

                    <td>{record.district}</td>

                    <td>{record.season}</td>

                    <td>{record.soil_type}</td>

                    <td>
                      <strong>{record.best_crop}</strong>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          ) : (

            <div style={{
              textAlign: 'center',
              padding: '3rem',
              color: 'var(--text-gray)'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
              <p>No history available yet</p>
            </div>

          )}

          <button
            onClick={() => navigate('/location')}
            className="btn btn-primary btn-full"
            style={{ marginTop: '2rem' }}
          >
            🌱 Get New Recommendation
          </button>

        </div>

      </div>

    </div>
  );
}

export default History;