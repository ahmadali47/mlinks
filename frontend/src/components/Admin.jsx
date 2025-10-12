import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import axios from 'axios';
import imageCompression from 'browser-image-compression';

import checkAuth from '../hooks/auth.js';
import Logout from '../hooks/logout.js';

import LinkCard from './linkCard.jsx';

import backImg from '../assets/back.png';
import shareImg from '../assets/share.png';
import icon from '../assets/icon.png';


const BACK_URL = import.meta.env.VITE_BACK_URL;
const FRONT_URL = import.meta.env.VITE_FRONT_URL;

const [s, url] = FRONT_URL.split("//");


import {
  DndContext,
  closestCenter,
  closestCorners
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy
} from '@dnd-kit/sortable'
import { set } from 'mongoose';

// import SortableLinkCard from './SortableLinkCard'













export default function Admin() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(null);
  const menuRef = useRef(null);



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




  useEffect(() => {
    function handleClickOutside(e) {
      // If the menu is mounted and the click target is NOT inside it:
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    }

    // use capture phase so it runs before any stopPropagation
    document.addEventListener("pointerdown", handleClickOutside, true);
    return () => document.removeEventListener("pointerdown", handleClickOutside, true);
  }, []);


  // function updateLink(index, field, value) {
  //   const copy = [...links]
  //   copy[index][field] = value
  //   setLinks(copy)
  // }

  // function removeLink(index) {
  //   setLinks(links.filter((_, i) => i !== index))
  // }


  const [profile, setProfile] = useState({
    email: '',
    username: '',
    displayName: '',
    picture: '',
    desc: '',
    links: []
  });



  // all the functions for links

  function addLink() {
    setProfile(prev => ({
      ...prev,
      links: [...prev.links, { id: crypto.randomUUID(), title: '', url: '' }]
    }))
  }

  function updateLink(index, field, value) {
    setProfile(prev => {
      const newLinks = [...prev.links];
      newLinks[index][field] = value;
      return { ...prev, links: newLinks };
    });
  }

  function removeLink(index) {
    setProfile(prev => ({
      ...prev,
      links: prev.links.filter((_, i) => i !== index)
    }));
  }

  function handleDragEnd(event) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    setProfile(prev => {
      const oldIndex = prev.links.findIndex(l => l.id === active.id)
      const newIndex = prev.links.findIndex(l => l.id === over.id)

      return {
        ...prev,
        links: arrayMove(prev.links, oldIndex, newIndex)
      }
    })
  }








  async function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      alert('File size exceeds 5MB limit.');
      return;
    }

    const options = {
      maxSizeMB: 5,             // target max size (e.g. 1 MB)
      maxWidthOrHeight: 300,    // resize if bigger
      useWebWorker: true
    };

    try {
      const compressedFile = await imageCompression(file, options);
      const base64 = await imageCompression.getDataUrlFromFile(compressedFile);
      setProfile(prev => ({ ...prev, picture: base64 }));
    } catch (err) {
      console.error(err);
    }
  }


  useEffect(() => {
    checkAuth(setUser, setProfile, setLoading, navigate);
  }, []);

  const handleLogout = async () => Logout(navigate);

  function handleInputChange(e) {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value       // update only the field that changed
    }));

  }






  const handleSubmit = async (e) => {
    e.preventDefault()

    // const base64Image = await fileToBase64(selectedFile);

    axios.post(`${BACK_URL}/api/profile`, profile, { withCredentials: true })
      .then(res => {
        console.log(res.data);
      })
      .catch(err => console.error(err))
  }



  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
      </div>
    );
  }



  return (
    <>

      <div
        ref={containerRef}
        style={{ backgroundImage: `url(${backImg})` }}
        className={`
          min-h-screen pb-6
          max-[431px]:pb-0 
       
          `} >
           


        {/* Navbar */}
        <nav className="flex justify-between items-center bg-white/90 shadow-md">

          {/* Logo */}
          <div className="pl-2 flex">
            <img src={icon}
              alt="mlinks"
              onClick={() => navigate('/')}
              className="cursor-pointer w-[35px] h-auto" />

            <h1 onClick={() => navigate('/')}
              className="cursor-pointer font-sans text-3xl font-bold text-black/90 tracking-wide">
              mLinks
            </h1>
          </div>

          {/* profile */}
          <div className='p-2' >
            {user.picture ? (<img
              src={user.picture}
              alt={user.name}
              onClick={() => setShowMenu(prev => !prev)}
              className="cursor-pointer hover:outline-black/20 hover:outline-4 mr-2 w-12 h-12 rounded-full"
            />) : setLoading(true)}
          </div>



          {/* drop down menu when click the profile */}
          {showMenu &&
            <div ref={menuRef}
              className={`z-1 flex flex-col border border-gray-300 p-4 bg-white/90 gap-2 rounded-2xl absolute right-12 top-20 origin-top-right bg-white border border-gray-200 rounded-md shadow-lg transition-all duration-200 ease-out ${showMenu ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}>

              <div className='flex' >
                <div >
                  <img
                    src={user.picture}
                    alt={user.name}
                    className=" w-16 h-16 rounded-full"
                  />
                </div>
                <div className='flex flex-col pl-2'>
                  <h2 className=" text-xl font-semibold">{user.name}</h2>
                  <p className=" text-gray-600">{user.email}</p>
                </div>

              </div>

              <hr className="border border-gray-300" />
              <button
                onClick={handleLogout}
                className=" cursor-pointer font-semibold bg-black/90 text-white/90 px-4 py-2 rounded-2xl hover:bg-black/100 ">
                Logout
              </button>

            </div>}

        </nav>
        {/* end of navbar */}






        {/* username field shown here  */}
        <div className='mt-6 mx-auto flex flex-row justify-center items-center gap-2
        max-[431px]:px-2
        max-[415px]:w-fit'>

          <div
            className=" border border-white bg-white/90 backdrop-blur-lg backdrop-brightness-50 w-sm text-gray-800 shadow-md px-3 py-2 rounded-xl focus:outline-none 
            max-[431px]:w-fit max-[431px]:text-sm"
          >
            <label htmlFor="username">
              {url}/
              <input
                id='username'
                name='username'
                type="text"
                placeholder='username'
                value={profile.username}
                onChange={handleInputChange}
                className=" text-gray-800 focus:outline-none
                max-[415px]:w-36" />
            </label>

          </div>
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: "mlinks",
                  text: "Here’s a cool link",
                  url: `${FRONT_URL}/${profile.username}`, // or your custom link
                })
                  .then(() => console.log("Shared successfully"))
                  .catch((err) => console.error("Error sharing:", err));
              } else {
                // fallback if share not supported
                navigator.clipboard.writeText(window.location.href);
                alert("Link copied to clipboard!");
              }
            }}
            className="cursor-pointer rounded-xl bg-white/90 hover:bg-white/60"
          >
            <img src={shareImg} alt="share"
              className='w-10 px-2 py-2' />
          </button>
        </div>




        {/* Form Area  */}
        <div className=" bg-white/90 backdrop-blur-lg backdrop-brightness-50 w-fit flex flex-col items-center justify-center max-w-3xl mx-auto rounded-lg shadow-md p-8 mt-6
        max-[431px]:w-full max-[431px]:mx-0 max-[431px]:px-2 max-[431px]:py-4">

          <form className='flex flex-col gap-4' onSubmit={handleSubmit} action="#">

            <div className='flex 
            max-[431px]:flex-col max-[431px]:items-center'>

              {/* image show and change */}
              <div className=' flex flex-col mr-4'>

                <label htmlFor='picture' className=" overflow-hidden relative group cursor-pointer block rounded-full text-gray-200 mb-2">

                  <img
                    className=' w-24 h-24 object-cover object-center rounded-full'
                    src={`${profile.picture}`}
                    alt="profile picture" />

                  <div className='absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-30 transition-opacity duration-200'>
                  </div>

                  <input
                    id='picture'
                    name='picture'
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden w-sm px-3 py-2 border  border-gray-300"
                  />

                </label>
              </div>

              {/* name and desc */}
              <div className=' flex flex-col gap-4 flex-grow'>

                <label className='flex flex-col text-gray-800' htmlFor="name">Name
                  <input
                    id="displayName"
                    type="text"
                    name="displayName"
                    placeholder="Your Name"
                    value={profile.displayName}
                    onChange={handleInputChange}
                    className=" text-black w-fit px-3 py-2 border-2 border-gray-500 rounded-xl focus:outline-none"
                    required />
                </label>

                <label className='flex flex-col text-gray-800' htmlFor="desc">Description
                  <textarea
                    id="desc"
                    name="desc"
                    rows="4"
                    cols="12"
                    placeholder="Write your description here..."
                    value={profile.desc}
                    onChange={handleInputChange}
                    className="text-black w-sm px-3 py-2 border-2 border-gray-500 rounded-xl focus:outline-none resize-none
                    max-[415px]:w-78"
                  />
                </label>

              </div>
            </div>


            {/* button and links and urls */}
            <div className='flex flex-col items-center gap-4'>

              <button
                type="button"
                onClick={addLink}
                className="text-black font-semibold px-4 py-2 rounded-xl cursor-pointer border border-black bg-yellow-500 hover:bg-yellow-600">+ Add Link
              </button>

              <div >

                {profile.links.map((link, index) => (
                  <LinkCard
                    key={index}         // unique id for react
                    // id={link.id}          // required by DndKit for drag tracking
                    index={index}
                    link={link}           // the actual {title, url, id} object
                    updateLink={updateLink}
                    removeLink={removeLink}
                  />
                ))}

              </div>

              <div className='  flex w-full justify-end'>
                <button
                  type="submit"
                  className=" text-white/90 px-6 py-2 rounded-xl cursor-pointer bg-black/90 hover:bg-black">Save
                </button>
              </div>

            </div>

          </form>
          {/* End of form  */}

        </div >

      </div >

    </>
  );
}