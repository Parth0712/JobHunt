import React, { useState, useCallback } from "react";
import emailjs from "@emailjs/browser"; // Import EmailJS
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "sonner";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import axios from "axios";

const shortlistingStatus = ["Accepted", "Rejected"];

const ApplicantsTable = () => {
    const { applicants } = useSelector((store) => store.application);
    const dispatch = useDispatch();
    const [updatingId, setUpdatingId] = useState(null);

    const sendEmail = async (email, name, status) => {
        const templateParams = {
            name: name,
            email: email,
            status: status,
        };

        try {
            const response = await emailjs.send(
                "service_ji7iom4",     // Your EmailJS Service ID
                "template_09frrmb",   // Your EmailJS Template ID
                templateParams,
                "tKga74Qj5HPTDV1Bm"  // Your Public Key
            );
            console.log("Email sent successfully:", response);
            toast.success(`Email sent to ${email}`);
        } catch (error) {
            console.error("Error sending email:", error);
            toast.error("Failed to send email");
        }
    };

    const statusHandler = useCallback(async (status, id) => {
        setUpdatingId(id);
        try {
            axios.defaults.withCredentials = true;
            const res = await axios.post(`${APPLICATION_API_END_POINT}/status/${id}/update`, { status });

            if (res.data.success) {
                toast.success(res.data.message);

                // Update Redux store immediately
                dispatch({
                    type: "UPDATE_APPLICANT_STATUS",
                    payload: { id, status },
                });

                // Find the applicant's details
                const applicant = applicants.applications.find((item) => item._id === id);
                if (applicant) {
                    sendEmail(applicant?.applicant?.email, applicant?.applicant?.fullname, status);
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            setUpdatingId(null);
        }
    }, [dispatch, applicants]);

    return (
        <div>
            <Table>
                <TableCaption className="text-gray-300">A list of recently applied users</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead className="text-gray-200">Full Name</TableHead>
                        <TableHead className="text-gray-200">Email</TableHead>
                        <TableHead className="text-gray-200">Contact</TableHead>
                        <TableHead className="text-gray-200">Resume</TableHead>
                        <TableHead className="text-gray-200">Date</TableHead>
                        <TableHead className="text-right text-gray-200">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody className="text-gray-200">
                    {applicants?.applications?.map((item) => {
                        const isPending = !item.status || item.status.toLowerCase() === "pending";

                        return (
                            <TableRow key={item._id}>
                                <TableCell>{item?.applicant?.fullname}</TableCell>
                                <TableCell>{item?.applicant?.email}</TableCell>
                                <TableCell>{item?.applicant?.phoneNumber}</TableCell>
                                <TableCell>
                                    {item.applicant?.profile?.resume ? (
                                        <a
                                            className="text-blue-600 cursor-pointer"
                                            href={`http://localhost:8000/api/v1/user/resume/${item?.applicant?._id}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {item?.applicant?.profile?.resumeOriginalName}
                                        </a>
                                    ) : (
                                        <span>NA</span>
                                    )}
                                </TableCell>
                                <TableCell>{item?.applicant.createdAt.split("T")[0]}</TableCell>
                                <TableCell className="float-right cursor-pointer">
                                    {isPending ? (
                                        <div className="flex space-x-2">
                                            {shortlistingStatus.map((status) => (
                                                <button
                                                    key={status}
                                                    className={`px-3 py-1 text-white rounded ${
                                                        status === "Accepted" ? "bg-green-500" : "bg-red-500"
                                                    } ${updatingId === item._id ? "opacity-50 pointer-events-none" : ""}`}
                                                    onClick={() => statusHandler(status, item._id)}
                                                    disabled={updatingId === item._id}
                                                >
                                                    {updatingId === item._id ? "Updating..." : status}
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <span className="text-green-500 font-semibold">Marked Done ({item.status})</span>
                                    )}
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
};

export default ApplicantsTable;
