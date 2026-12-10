
import { supabase } from "./supabase.js";

// 1. REGISTER STUDENT
export async function registerUser(name, email, password) {
    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                full_name: name
            }
        }
    });

    if (error) throw error;
    return data;
}

// 2. LOGIN USER
export async function loginUser(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) throw error;
    return data;
}

// 3. GET USER ROLE
export async function getUserRole() {
    const { data: { user }, error: authError } =
        await supabase.auth.getUser();

    if (authError) throw authError;
    if (!user) throw new Error("User is not logged in");

    const { data, error } = await supabase
        .from("profiles")
        .select("full_name, role, approved")
        .eq("id", user.id)
        .single();

    if (error) throw error;
    return data;
}

// 4. LOGOUT USER
export async function logoutUser() {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;
    return true;
}

// 5. CREATE ANNOUNCEMENT
export async function createAnnouncement(title, description, category) {
    const { data: { user }, error: authError } =
        await supabase.auth.getUser();

    if (authError) throw authError;
    if (!user) throw new Error("Please log in first");

    const { data, error } = await supabase
        .from("announcements")
        .insert({
            title,
            description,
            category,
            teacher_id: user.id
        })
        .select()
        .single();

    if (error) throw error;
    return data;
}

// 6. GET ANNOUNCEMENTS
export async function getAnnouncements() {
    const { data, error } = await supabase
        .from("announcements")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
}

// 7. CREATE ASSIGNMENT
export async function createAssignment(
    title, subject, description, deadline
) {
    const { data: { user }, error: authError } =
        await supabase.auth.getUser();

    if (authError) throw authError;
    if (!user) throw new Error("Please log in first");

    const { data, error } = await supabase
        .from("assignments")
        .insert({
            title,
            subject,
            description,
            deadline: deadline || null,
            teacher_id: user.id
        })
        .select()
        .single();

    if (error) throw error;
    return data;
}

// 8. GET ASSIGNMENTS
export async function getAssignments() {
    const { data, error } = await supabase
        .from("assignments")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
}

// 9. SUBMIT ASSIGNMENT
export async function submitAssignment(assignmentId, url) {
    const { data: { user }, error: authError } =
        await supabase.auth.getUser();

    if (authError) throw authError;
    if (!user) throw new Error("Please log in first");

    const { data, error } = await supabase
        .from("submissions")
        .insert({
            assignment_id: assignmentId,
            student_id: user.id,
            submission_url: url
        })
        .select()
        .single();

    if (error) throw error;
    return data;
}
