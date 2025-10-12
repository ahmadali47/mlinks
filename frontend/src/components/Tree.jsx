import { React, useState, useEffect, useRef } from 'react'
import { useParams } from "react-router-dom";
import axios from 'axios';


const BACK_URL = import.meta.env.VITE_BACK_URL;
const FRONT_URL = import.meta.env.VITE_FRONT_URL;



const Tree = () => {

    const containerRef = useRef(null);
    const [containerHeight, setContainerHeight] = useState(window.innerHeight);

    const [orientation, setOrientation] = useState(
        window.innerHeight > window.innerWidth ? "portrait" : "landscape"
    );

    useEffect(() => {

        const handleResize = () => {

            if (containerRef.current) {
                setContainerHeight(containerRef.current.offsetHeight);
            }

            setOrientation(window.innerHeight > window.innerWidth ? "portrait" : "landscape");
        };

        // Run once on page load
        handleResize();

        // Update whenever screen size/orientation changes
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const { username } = useParams();
    const [tree, setTree] = useState({
        displayName: '',
        desc: '',
        picture: '',
        links: []
    });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                // setLoading(true);
                const res = await axios.get(`${BACK_URL}/api/${username}`);
                // console.log(res.data);
                setTree(res.data);
            } catch (err) {
                console.error(err);
                // setError('User not found');
            }
        };

        fetchProfile();
    }, [username]);

    return (
        <div ref={containerRef}
            className={` flex flex-col bg-black/90 justify-center items-center min-h-screen
    ${orientation === "portrait" ? "h-full w-full" : "h-full w-full"}
    ${containerHeight < window.innerHeight ? 'h-full' : 'h-full'} `}>

            {/* this is the card for show */}
            <div
                style={{
                    backgroundImage: `url(${tree.picture})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    backgroundSize: '200%'
                }}
                className={`my-2 rounded-3xl
                max-[431px]:w-full max-[431px]:m-0

             `}
            >

                <div
                    className=' bg-black/60 backdrop-blur-2xl backdrop-brightness-90 px-8 py-16 flex flex-col justify-center items-center rounded-2xl gap-12
                    max-[431px]:px-6 max-[431px]:py-12
                    max-[431px]:w-full max-[431px]:h-fit'
                >

                    <img
                        // src={tree.picture ? tree.picture : null}
                        src={tree.picture ? tree.picture : null}
                        alt={tree.displayName}
                        className=" w-32 h-32 object-cover object-center rounded-full
                        max-[431px]:w-28 max-[431px]:h-28"
                    />

                    <div
                        className=' flex flex-col w-sm items-center justify-center
                        max-[431px]:w-xs gap-4'
                    >
                        <h1
                            className='text-white font-semibold text-2xl
                            max-[431px]:text-2xl'
                        >{tree.displayName}</h1>

                        <p
                            className='text-center text-white text-lg
                            max-[431px]:text-[16px]'
                        >{tree.desc}</p>

                    </div>

                    <div
                        className=' flex flex-col items-center justify-center gap-8'
                    >

                        {/* {tree.links[0].title} */}
                        {tree.links.map((link, index) => (

                            <div key={index}
                                className='border-2 border-white/30 bg-white/10 cursor-pointer w-md text-center rounded-xl px-2 py-3 text-white font-semibold hover:bg-black/60
                                max-[431px]:w-xs'
                                onClick={() => window.open(link.url, "_blank")}
                            >

                                {link.title}

                            </div>

                        ))}

                    </div>

                    <button
                        className=' cursor-pointer bg-white/80 rounded-full px-12 py-4 font-semibold text-black text-lg hover:bg-white/100
                        max-[431px]:px-10 max-[431px]:py-3 max-[431px]:text-base'
                        onClick={() => window.open(FRONT_URL, "_blank")}
                    >
                        Join {tree.displayName} on mlinks

                    </button>

                </div>

            </div>

        </div>
    )
}

export default Tree;