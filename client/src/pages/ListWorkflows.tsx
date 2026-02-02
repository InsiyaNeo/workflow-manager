import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchWorkflows, deleteWorkflow, WorkflowListItem } from '../api';

export default function ListWorkflows() {
  const [workflows, setWorkflows] = useState<WorkflowListItem[]>([]);
  const [filteredWorkflows, setFilteredWorkflows] = useState<WorkflowListItem[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    loadWorkflows();
  }, []);

  useEffect(() => {
    if (search) {
      setFilteredWorkflows(
        workflows.filter(w => 
          w.name.toLowerCase().includes(search.toLowerCase())
        )
      );
    } else {
      setFilteredWorkflows(workflows);
    }
  }, [search, workflows]);

  const loadWorkflows = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchWorkflows();
      setWorkflows(data);
      setFilteredWorkflows(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (name: string) => {
    try {
      setError(null);
      await deleteWorkflow(name);
      setSuccess(`Workflow "${name}" deleted successfully`);
      setDeleteConfirm(null);
      loadWorkflows();
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) {
    return <div className="loading">Loading workflows...</div>;
  }

  return (
    <div>
      {error && (
        <div className="alert alert-error">
          <strong>Error:</strong> {error}
        </div>
      )}
      
      {success && (
        <div className="alert alert-success">
          <strong>Success:</strong> {success}
        </div>
      )}

      <div className="flex-between mb-20">
        <h2>Workflows</h2>
        <Link to="/create" className="btn btn-primary">
          + Create New Workflow
        </Link>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search workflows..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredWorkflows.length === 0 ? (
        <div className="empty-state">
          <h2>No workflows found</h2>
          <p>
            {search ? 'Try adjusting your search' : 'Create your first workflow to get started'}
          </p>
        </div>
      ) : (
        <div className="card">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Workflow Name</th>
                  <th>File Name</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredWorkflows.map((workflow) => (
                  <tr key={workflow.fileName}>
                    <td>{workflow.name}</td>
                    <td>{workflow.fileName}.json</td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                        <Link
                          to={`/edit/${encodeURIComponent(workflow.fileName)}`}
                          className="btn btn-primary"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => setDeleteConfirm(workflow.fileName)}
                          className="btn btn-danger"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Confirm Delete</h2>
            <p>Are you sure you want to delete the workflow "{deleteConfirm}"?</p>
            <p style={{ marginTop: '10px', color: '#e74c3c' }}>This action cannot be undone.</p>
            <div className="modal-actions">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
