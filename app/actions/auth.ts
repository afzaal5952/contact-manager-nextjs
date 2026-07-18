"use server";

import axios from "axios";
import { redirect } from "next/navigation";
import { deleteSession, setSession } from "../_lib/session";
import type { UserType } from "@/app/_type/user";

const API_URL = "http://localhost:3001";

export async function loginAction(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    console.log("Email:", email);
    console.log("Password:", password);

    try {
        const response = await axios.get(
            `${API_URL}/users?email=${email}&password=${password}`
        );

        console.log("Response:", response.data);

        const user: UserType = response.data[0];

        if (!user) {
            throw new Error("Invalid email or password");
        }

        await setSession(user);

        redirect("/contact");

    } catch (error) {
        console.error("ACTUAL ERROR:");
        console.error(error);

        // DO NOT replace the error
        throw error;
    }
}

export async function logoutAction() {
    await deleteSession();
    redirect("/login");
}