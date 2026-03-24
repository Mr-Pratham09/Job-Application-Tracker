import { useEffect, useState } from 'react';

const JobForm = ({ onAddJob, editJobs, onUpdateJob, onClearEdit }) => {

    const [formCompany, setFormCompany] = useState("");
    const [formRole, setFormRole] = useState("");
    const [formSelect, setFormSelect] = useState("Applied");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formCompany.trim() || !formRole.trim()) {
            setError("All fields are required");
            return;
        }

        setError("");


        if (editJobs) {
            onUpdateJob({
                id: editJobs.id,
                company: formCompany,
                role: formRole,
                status: formSelect,
            });

            onClearEdit();
        }
        else {
            let obj = {
                id: Date.now(),
                company: formCompany,
                role: formRole,
                status: formSelect,
            };
            onAddJob(obj);
        }
        setFormCompany("");
        setFormRole("");
        setFormSelect("Applied");

    }

    useEffect(() => {
        if (editJobs) {
            setFormCompany(editJobs.company);
            setFormRole(editJobs.role);
            setFormSelect(editJobs.status);
        }
    }, [editJobs]);

    return (

        <div className="bg-white p-6 rounded-2xl shadow-lg max-w-2xl">
            <form onSubmit={handleSubmit} className="space-y-4">

                <h2 className="text-xl font-semibold">
                    {editJobs ? "Edit Job" : "Add New Job"}
                </h2>

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <input
                    type="text"
                    placeholder="Company Name"
                    value={formCompany}
                    onChange={(e) => setFormCompany(e.target.value)}
                    className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <input
                    type="text"
                    placeholder="Role"
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value)}
                    className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <select
                    value={formSelect}
                    onChange={(e) => setFormSelect(e.target.value)}
                    className="w-full border cursor-pointer rounded px-3 py-2"
                >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Selected">Selected</option>
                </select>

                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg w-full transition font-medium cursor-pointer">
                    {editJobs ? "Update Job" : "Add Job"}
                </button>

            </form>
        </div>
    )
}

export default JobForm