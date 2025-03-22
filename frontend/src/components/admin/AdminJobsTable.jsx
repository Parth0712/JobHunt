import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Avatar, AvatarImage } from '../ui/avatar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Edit2, Eye, MoreHorizontal, Trash2 } from 'lucide-react'; // Replace with actual delete icon
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
// import { setSingleJob } from '@redux/jobSlice';
import axios from 'axios';
import { JOB_API_END_POINT } from '@/utils/constant';
import { setSingleJob } from '@/redux/jobSlice';

const AdminJobsTable = () => { 
    const dispatch = useDispatch();
    const { allAdminJobs, searchJobByText } = useSelector(store => store.job);
    console.log(allAdminJobs);
    

    const [filterJobs, setFilterJobs] = useState(allAdminJobs);
    const navigate = useNavigate();

    useEffect(() => { 
        const filteredJobs = allAdminJobs.filter((job) => {
            if (!searchJobByText) {
                return true;
            }
            return job?.title?.toLowerCase().includes(searchJobByText.toLowerCase()) || job?.company?.name.toLowerCase().includes(searchJobByText.toLowerCase());
        });
        setFilterJobs(filteredJobs);
    }, [allAdminJobs, searchJobByText]);

    const handleDelete = async (jobId) => {
        console.log(jobId);
        try {
            let res = await axios.get(`${JOB_API_END_POINT}/delete/${jobId}`, {
                headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
            });
            console.log(res);
          } catch (error) {
            console.error("Error deleting job:", error);
        }
    };

    return (
        <div>
            <Table>
                <TableCaption>A list of your recent posted jobs</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead className="text-gray-200 ">Company Name</TableHead>
                        <TableHead className="text-gray-200">Role</TableHead>
                        <TableHead className="text-gray-200">Date</TableHead>
                        <TableHead className="text-right text-gray-200">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody> 
                    {
                        filterJobs?.map((job) => (
                            <tr key={job._id}>
                                <TableCell className="text-gray-100 text-xl" >{job?.company?.name}</TableCell>
                                <TableCell className="text-gray-100 text-xl">{job?.title}</TableCell>
                                <TableCell className="text-gray-200">{job?.createdAt.split("T")[0]}</TableCell>
                                <TableCell className="text-right cursor-pointer">
                                    <Popover>
                                        <PopoverTrigger className='text-gray-200'><MoreHorizontal /></PopoverTrigger>
                                        <PopoverContent className="w-32">
                                            <div onClick={() => {
                                                dispatch(setSingleJob(job));
                                                navigate(`/admin/jobs/${job._id}`);
                                            }} className='flex items-center gap-2 w-fit cursor-pointer'>
                                                <Edit2 className='w-4' />
                                                <span>Edit</span>
                                            </div>
                                            <div onClick={() => handleDelete(job._id)} className='flex items-center gap-2 w-fit cursor-pointer mt-2'>
                                                <Trash2 className='w-4' /> 
                                                <span>Delete</span>
                                            </div>
                                            <div onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)} className='flex items-center w-fit gap-2 cursor-pointer mt-2'>
                                                <Eye className='w-4'/>
                                                <span>Applicants</span>
                                            </div>
                                        </PopoverContent>
                                    </Popover>
                                </TableCell>
                            </tr>
                        ))
                    }
                </TableBody>
            </Table>
        </div>
    );
}

export default AdminJobsTable;
