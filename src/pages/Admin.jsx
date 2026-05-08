import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, doc, deleteDoc, getDoc, updateDoc } from "firebase/firestore";
import { FiUploadCloud, FiSearch, FiTrash2, FiPlus, FiCheck, FiEdit } from 'react-icons/fi';

const Admin = () => {
  const [loading, setLoading] = useState(false);
  const [searchId, setSearchId] = useState("");
  const [foundProduct, setFoundProduct] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isEditing, setIsEditing] = useState(false); // Edit mode tracking
  
  const [product, setProduct] = useState({
    name: "",
    desc: "",
    price: "",
    category: "stitched",
    showOnHome: false,
  });

  const handleUpload = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let finalUrls = isEditing ? foundProduct.imageUrls : [];

      // Agar nayi files select ki hain toh upload karein
      if (selectedFiles.length > 0) {
        const uploadPromises = selectedFiles.map(async (file) => {
          const formData = new FormData();
          formData.append('file', file);
          formData.append('upload_preset', 'ml_default');
          
          const response = await fetch(
            `https://api.cloudinary.com/v1_1/ddydagmcq/image/upload`,
            { method: 'POST', body: formData }
          );
          const data = await response.json();
          return data.secure_url;
        });
        finalUrls = await Promise.all(uploadPromises);
      }

      const productData = {
        title: product.name.toUpperCase(),
        description: product.desc,
        price: product.price,
        category: product.category,
        showOnHome: product.showOnHome,
        imageUrl: finalUrls[0],
        imageUrls: finalUrls,
        updatedAt: new Date()
      };

      if (isEditing) {
        // Update Existing Product
        await updateDoc(doc(db, "ads", foundProduct.id), productData);
        alert("PRODUCT UPDATED SUCCESSFULLY!");
      } else {
        // Create New Product
        if (selectedFiles.length === 0) throw new Error("PLEASE SELECT IMAGES");
        const docRef = await addDoc(collection(db, "ads"), { ...productData, createdAt: new Date() });
        alert("POSTED TO ROOHESINDH! ID: " + docRef.id);
      }

      // Reset
      resetForm();
    } catch (err) {
      alert("Error: " + err.message);
    }
    setLoading(false);
  };

  const resetForm = () => {
    setProduct({ name: "", desc: "", price: "", category: "stitched", showOnHome: false });
    setSelectedFiles([]);
    setFoundProduct(null);
    setSearchId("");
    setIsEditing(false);
  };

  const handleSearch = async () => {
    if(!searchId) return;
    const snap = await getDoc(doc(db, "ads", searchId.trim()));
    if(snap.exists()) setFoundProduct({id: snap.id, ...snap.data()});
    else alert("Invalid ID");
  };

  const startEdit = () => {
    setProduct({
      name: foundProduct.title,
      desc: foundProduct.description,
      price: foundProduct.price,
      category: foundProduct.category,
      showOnHome: foundProduct.showOnHome,
    });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pt-32 pb-20 px-6 bg-[#050505] min-h-screen text-white font-montserrat">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white/5 border border-white/10 p-10 rounded-sm">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <FiPlus className="text-luxuryGreen text-2xl" />
                <h2 className="text-2xl font-playfair italic uppercase tracking-widest text-luxuryGreen">
                  {isEditing ? "Update Product" : "Create New Ad"}
                </h2>
              </div>
              {isEditing && (
                <button onClick={resetForm} className="text-[10px] text-red-500 border border-red-500/20 px-3 py-1 uppercase tracking-widest">
                  Cancel Edit
                </button>
              )}
            </div>

            <form onSubmit={handleUpload} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input required placeholder="PRODUCT NAME" className="bg-transparent border-b border-white/10 py-3 outline-none text-[11px] uppercase focus:border-luxuryGreen" 
                  value={product.name} onChange={e => setProduct({...product, name: e.target.value})} />
                <input required type="number" placeholder="PRICE (PKR)" className="bg-transparent border-b border-white/10 py-3 outline-none text-[11px] focus:border-luxuryGreen" 
                  value={product.price} onChange={e => setProduct({...product, price: e.target.value})} />
              </div>

              <input required placeholder="DESCRIPTION" className="w-full bg-transparent border-b border-white/10 py-3 outline-none text-[11px] uppercase focus:border-luxuryGreen" 
                value={product.desc} onChange={e => setProduct({...product, desc: e.target.value})} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <select className="w-full bg-black border border-white/10 py-3 text-[10px] uppercase outline-none" 
                  value={product.category} onChange={e => setProduct({...product, category: e.target.value})}>
                  <option value="stitched">Stitched Collection</option>
                  <option value="unstitched">Unstitched Fabric</option>
                </select>

                <div onClick={() => setProduct({...product, showOnHome: !product.showOnHome})} className="flex items-center gap-3 cursor-pointer group bg-white/5 border border-white/10 px-4 py-3">
                  <div className={`w-5 h-5 border flex items-center justify-center transition-all ${product.showOnHome ? 'bg-luxuryGreen border-luxuryGreen' : 'border-white/20'}`}>
                    {product.showOnHome && <FiCheck className="text-black text-xs" />}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold">Show on Home Page</span>
                </div>
              </div>

              <div className="relative border-2 border-dashed border-white/10 p-10 text-center hover:border-luxuryGreen transition-colors group">
                <input type="file" multiple accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" 
                  onChange={e => setSelectedFiles(Array.from(e.target.files))} />
                <FiUploadCloud className="mx-auto text-4xl mb-4 text-gray-600 group-hover:text-luxuryGreen" />
                <p className="text-[10px] tracking-widest text-gray-400 uppercase">
                  {isEditing ? "SELECT NEW IMAGES TO REPLACE OLD ONES (OPTIONAL)" : selectedFiles.length > 0 ? `${selectedFiles.length} IMAGES SELECTED` : "DRAG & DROP OR CLICK TO UPLOAD"}
                </p>
              </div>

              <button disabled={loading} className="w-full py-5 bg-white text-black font-bold uppercase tracking-[0.3em] text-[11px] hover:bg-luxuryGreen hover:text-white transition-all disabled:opacity-30">
                {loading ? "SAVING CHANGES..." : isEditing ? "UPDATE PRODUCT" : "POST AD TO WEBSITE"}
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white/5 border border-white/10 p-8 rounded-sm">
            <h3 className="text-[11px] font-bold tracking-widest uppercase mb-6 flex items-center gap-2">
              <FiSearch className="text-luxuryGreen" /> Management
            </h3>
            <div className="space-y-4">
              <input type="text" placeholder="PASTE PRODUCT ID" className="w-full bg-transparent border border-white/10 p-3 text-[10px] outline-none focus:border-luxuryGreen"
                value={searchId} onChange={e => setSearchId(e.target.value)} />
              <button onClick={handleSearch} className="w-full py-3 border border-white/20 text-[9px] uppercase tracking-widest hover:bg-white hover:text-black transition-all font-bold">
                Find Product
              </button>
            </div>

            {foundProduct && (
              <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
                <div className="flex gap-4 items-center">
                  <img src={foundProduct.imageUrl} className="w-16 h-16 object-cover border border-white/10" alt="" />
                  <div>
                    <p className="text-[10px] font-bold uppercase truncate w-32">{foundProduct.title}</p>
                    <p className="text-[8px] text-luxuryGreen uppercase">{foundProduct.category}</p>
                  </div>
                </div>
                
                <button onClick={startEdit} className="w-full py-3 bg-blue-900/20 text-blue-400 text-[9px] uppercase font-bold flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all">
                  <FiEdit /> Edit Details
                </button>

                <button onClick={() => deleteDoc(doc(db, "ads", foundProduct.id)).then(() => resetForm())} className="w-full py-3 bg-red-900/20 text-red-500 text-[9px] uppercase font-bold flex items-center justify-center gap-2 hover:bg-red-600 hover:text-white transition-all">
                  <FiTrash2 /> Remove Ad
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Admin;