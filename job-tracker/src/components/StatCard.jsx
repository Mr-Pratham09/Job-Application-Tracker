import React from 'react'
import { Card, CardContent } from "@/components/ui/card";

const StatCard = ({ title, value }) => {
    return (
        <div>
            <Card className="rounded-2xl w-[25vh] cursor-pointer shadow-md hover:shadow-xl transition">
                <CardContent className="p-5 flex flex-col gap-2">
                    <p className="text-gray-500 text-sm">{title}</p>
                    <h2 className="text-3xl font-bold">{value}</h2>
                </CardContent>
            </Card>
        </div>
    )
}

export default StatCard