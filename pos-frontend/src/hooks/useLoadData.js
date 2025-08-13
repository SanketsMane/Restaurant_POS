import {useEffect, useState} from "react";
import {getUserData} from "../https/index.js";
import {removeUser, setUser} from "../redux/slices/userSlice.js";
import {useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";

const useLoadData = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {

        const fetchUser = async () => {
            try {
                const { data } = await getUserData();
                console.log(data);
                const { _id, name, email, phone, role } = data.data;
                dispatch(setUser({_id, name, email, phone, role}))

            } catch (error) {
                // Only redirect to auth if we're not already on the auth page
                if (window.location.pathname !== '/auth') {
                    dispatch(removeUser());
                    navigate("/auth");
                }
                console.log('Authentication required:', error.message);
            } finally {
                setIsLoading(false)
            }
        }

        // Only fetch user data if we're not on the auth page
        if (window.location.pathname !== '/auth') {
            fetchUser();
        } else {
            setIsLoading(false);
        }

    }, [dispatch, navigate]);

    return isLoading;
}

export default useLoadData;