import React from 'react'
import {Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader} from "@/components/ui/sidebar";

const AppSidebar = () => {
    return (
        <div>
            <Sidebar>

                <SidebarHeader>
                    <h2 className="text-lg font-bold">Job Tracker</h2>
                </SidebarHeader>

                <SidebarContent>
                    <SidebarGroup>
                        <div className="space-y-2">
                            <p className="cursor-pointer hover:text-blue-500">Dashboard</p>
                            <p className="cursor-pointer hover:text-blue-500">Jobs</p>
                            <p className="cursor-pointer hover:text-blue-500">Settings</p>
                            <p className="cursor-pointer hover:text-blue-500">Logout</p>
                        </div>
                    </SidebarGroup>
                </SidebarContent>

                <SidebarFooter>
                    <p className="text-sm text-gray-500">User Profile</p>
                </SidebarFooter>

            </Sidebar>
        </div>
    )
}

export default AppSidebar