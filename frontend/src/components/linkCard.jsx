
import dragIcon from '../assets/drg.svg';

export default function LinkCard({ index, link, updateLink, removeLink }) {
    return (
        <div className=" flex gap-2 mb-2 items-center
        max-[345px]:gap-1">
            <img src={dragIcon} alt="drag" width={"30"}
                className=" rounded hover:bg-gray-200 cursor-pointer " />

            <div className="w-fit border-2 border-gray-500 rounded-xl p-4 flex flex-col items-between gap-2
            max-[415px]:p-2" >
                <input
                    type="text"
                    placeholder="Title"
                    value={link.title}
                    onChange={e => updateLink(index, 'title', e.target.value)}
                    className="text-black w-fit px-3 py-2 border-2 border-gray-500 rounded-xl focus:outline-none
                    max-[415px]:w-fit
                    max-[345px]:w-42"
                />
                <input
                    type="text"
                    placeholder="URL"
                    value={link.url}
                    onChange={e => updateLink(index, 'url', e.target.value)}
                    className="text-black w-72 px-3 py-2 border-2 border-gray-500 rounded-xl focus:outline-none
                    max-[415px]:w-62
                    max-[345px]:w-56"
                />
            </div>
            <button
                type="button"
                onClick={() => removeLink(index)}
                className="border border-black text-sm text-white px-2 py-1 rounded-xl cursor-pointer bg-red-500 hover:bg-red-600"> ✕
            </button>
        </div>
    );
}
