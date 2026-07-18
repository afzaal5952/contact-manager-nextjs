"use client";
import React from "react";
import { logoutAction } from "../actions/auth";
import { useRouter } from "next/dist/client/components/navigation";
const LogoutButton = () => {
    const router= useRouter();
    const handleLogout = async() => {
    try{
    await logoutAction();
    // the redirect will happen in the server action, so no need to do anything here
    //this client-side code will not be executed after the redirect, so we don't need to worry about that
    router.push("/login");
    router.refresh();
    } 
    catch (error) {
        console.log("Error logging out:", error);
    }
  };

   return <button className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors cursor-pointer" onClick={handleLogout}>Logout</button>
    
};
export default LogoutButton