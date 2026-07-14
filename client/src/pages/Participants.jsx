import { useParams } from 'react-router-dom';
import api from "../services/api";
import {useEffect, useState } from "react";
import LoadingState from '../components/LoadingState';

export default function Participants(){
    const {id} = useParams();
    const [participants, setParticipants] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        setloading(true);
        const fetchParticipants = async () => {
            try {
                const response = await api.get(`/register/event/${id}`);
                setParticipants(response.data.registrations);
            } catch (error) {
                console.error("Error fetching participants:", error);
                setError(error.response?.data?.message || "Failed to fetch participants");
            }
            finally{
                setLoading(false);
            }
        };
        fetchParticipants();
    }, [id]);

    const cancelRegister = async (key) =>{
        setLoading(true);
        try{
            const response = await api.put(`/register/${key}/cancel`);
            setParticipants((prev) =>prev.map(p => p._id === key ? response.data : p));
        }
        catch(error){
            setError(error.response?.data?.message || "Failed to cancel");
        }
        finally{
            setLoading(false);
        }
    }

    if(error)return<div>{error}</div>
    if(loading) return <LoadingState message = "Loading Participants.."/>
    return( <>
        <table>
            <thead><tr>
            <th>Name of the Participant</th>
            <th>Email</th>
            <th>Department</th>
            <th>College</th>
            <th>Education Level</th>
            <th>Yeat</th>
            <th>Roll No</th>
            <th>Gender</th>
            <th>Registration Status</th></tr>
            </thead>
            <tbody>
            {participants.map((participant)=>(
                <div key={participant._id}>
                <tr>
                   <td> {participant.user.name}</td>
                   <td>{participant.user.email}</td>
                   <td>{participant.user.department}</td>
                   <td>{participant.user.educationLevel}</td>
                   <td>{participant.user.year}</td>
                   <td>{participant.user.gender}</td>
                   <td>{participant.user.rollno}</td>
                   <td>{participant.user.college}</td>
                   <button onClick ={() =>{cancelRegister(participant._id)}}>Cancel registration</button>
                </tr>
                </div>
            ))}
            </tbody>
        </table>
    </>)
}