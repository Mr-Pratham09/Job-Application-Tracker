import React from 'react'

const StatusBadge = ({ status }) => {
    const statusColors = {
        Applied: "bg-blue-500 text-white",
        Interview: "bg-orange-500 text-white",
        Rejected: "bg-red-500 text-white",
        Selected: "bg-green-500 text-white",
    };

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold shadow-sm transition duration-200 ${statusColors[status]}`}>
            {status}
        </span>
    )
}

export default StatusBadge