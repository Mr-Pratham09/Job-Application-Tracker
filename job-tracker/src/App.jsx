import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import JobForm from './components/JobForm'
import JobList from './components/JobList'


function App() {
  const [jobs, setJobs] = useState(() => {
    let savedJobs = localStorage.getItem("jobs");
    if (savedJobs) {
      return JSON.parse(savedJobs);
    }

    return [];
  });

  const [editJobs, setEditJobs] = useState(null);

  const handleEdit = (job) => {
    setEditJobs(job);
  }

  const clearEdit = () => {
    setEditJobs(null);
  }

  const updateJob = (updatedJob) => {
    const updatedJobs = jobs.map((job) =>
      job.id === updatedJob.id ? updatedJob : job
    );
    setJobs(updatedJobs);
  };

  const [filterStatus, setFilterStatus] = useState("all");

  const filterJobs = () => {
    return filterStatus === "all" ? jobs : jobs.filter((job) => job.status === filterStatus);
  }

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const deleteJob = (id) => {
    let newArr = jobs.filter(job => job.id !== id);
    setJobs(newArr);
  }

  const addJobs = (newJob) => {
    setJobs([...jobs, newJob]);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">

        <Header />
        <JobForm
          onAddJob={addJobs}
          onUpdateJob={updateJob}
          editJobs={editJobs}
          onClearEdit={clearEdit}
        />

        <div className="flex items-center gap-3">
          <label className="font-medium">Filter Jobs:</label>
          <select
            className="border rounded px-3 py-2"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Rejected">Rejected</option>
            <option value="Selected">Selected</option>
          </select>
        </div>

        <JobList
          jobs={filterJobs()}
          onDeleteJob={deleteJob}
          handleEdit={handleEdit}
        />

      </div>
    </div>
  )
}

export default App
