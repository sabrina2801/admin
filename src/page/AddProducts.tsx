import { useState } from "react"
import { Link } from "react-router-dom";

const COLORS = [
  { id: 1, colorName: "#93C5FD", name: "Light Blue" },
  { id: 2, colorName: "#F87171", name: "Coral" },
  { id: 3, colorName: "#60A5FA", name: "Blue" },
  { id: 4, colorName: "#FBBF24", name: "Yellow" },
  { id: 5, colorName: "#10B981", name: "Green" },
  { id: 6, colorName: "#374151", name: "Dark Gray" },
]

export default function AddProductPage() {
  const [colors, setColors] = useState(COLORS)
  const [tags, setTags] = useState(["T-Shirt", "Men Clothes", "Summer Collection"])
  const [tagInput, setTagInput] = useState("")

  const handleDeleteColor = (id: number) => {
    setColors(colors.filter((color) => color.id !== id))
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()])
      setTagInput("")
    }
  }

  return (
    <div className="min-h-screen dark:bg-gray-800 dark:text-white bg-gray-50 p-6">
 
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Link to={'/products'} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <h1 className="text-2xl">
            <span className="font-bold">Products / </span>
            <span className="font-bold">Add new</span>
          </h1>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Save
          </button>
        </div>
      </div>

      <div className="flex gap-6">
    
        <div className="flex-1 space-y-6">
        
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4">Information</h2>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <input
                  type="text"
                  placeholder="Product name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Code"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Text Editor Toolbar */}
            <div className="mb-2">
              <div className="flex items-center gap-1 p-2 border border-gray-300 rounded-t-lg bg-gray-50">
                <button className="px-2 py-1 hover:bg-gray-200 rounded">Normal</button>
                <div className="w-px h-5 bg-gray-300 mx-1"></div>
                <button className="px-2 py-1 hover:bg-gray-200 rounded font-bold">B</button>
                <button className="px-2 py-1 hover:bg-gray-200 rounded italic">I</button>
                <button className="px-2 py-1 hover:bg-gray-200 rounded underline">U</button>
                <button className="px-2 py-1 hover:bg-gray-200 rounded line-through">S</button>
                <div className="w-px h-5 bg-gray-300 mx-1"></div>
                <button className="px-2 py-1 hover:bg-gray-200 rounded">≡</button>
                <button className="px-2 py-1 hover:bg-gray-200 rounded">≡</button>
                <div className="w-px h-5 bg-gray-300 mx-1"></div>
                <button className="px-2 py-1 hover:bg-gray-200 rounded">Tx</button>
              </div>
            </div>

            <textarea
              placeholder="Description"
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-b-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="grid grid-cols-2 gap-4 mt-4">
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-500">
                <option>Categories</option>
              </select>
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-500">
                <option>Brands</option>
              </select>
            </div>
          </div>

          {/* Price Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4">Price</h2>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <input
                type="text"
                placeholder="Product price"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Discount"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Count"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-3">
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
              <span className="text-sm text-gray-700">Add tax for this product</span>
            </div>
          </div>

          {/* Different Options Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold">Different Options</h2>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <p className="text-sm text-gray-500 mb-4">This product has multiple options</p>

            {/* Options */}
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Options</h3>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Option 1"
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Value"
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">Size</h3>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm flex items-center gap-1">
                    S <button className="text-gray-500 hover:text-gray-700">×</button>
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm flex items-center gap-1">
                    M <button className="text-gray-500 hover:text-gray-700">×</button>
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm flex items-center gap-1">
                    L <button className="text-gray-500 hover:text-gray-700">×</button>
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm flex items-center gap-1">
                    XL <button className="text-gray-500 hover:text-gray-700">×</button>
                  </span>
                </div>
              </div>

              <div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Option 2"
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Value"
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">Weight</h3>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm flex items-center gap-1">
                    10 <button className="text-gray-500 hover:text-gray-700">×</button>
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm flex items-center gap-1">
                    20 <button className="text-gray-500 hover:text-gray-700">×</button>
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm flex items-center gap-1">
                    30 <button className="text-gray-500 hover:text-gray-700">×</button>
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm flex items-center gap-1">
                    40 <button className="text-gray-500 hover:text-gray-700">×</button>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Option 2"
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Value"
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <button className="mt-4 text-blue-600 text-sm font-medium flex items-center gap-1 hover:text-blue-700">
              <span className="text-xl">+</span> Add more
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div className="w-[400px] space-y-6">
          {/* Colour Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Colour:</h2>
              <button className="flex items-center gap-1 text-blue-600 text-sm font-medium hover:text-blue-700">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Create new
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              {colors.map((color) => (
                <div key={color.id} className="relative group">
                  <div
                    className="w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110"
                    style={{ backgroundColor: color.colorName }}
                  />
                  <button
                    onClick={() => handleDeleteColor(color.id)}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                  >
                    <svg className="w-3 h-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Tags Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4">Tags</h2>

            <div className="flex gap-2 mb-3">
              <input
                type="text"
                placeholder="Tags name"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddTag()}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleAddTag}
                className="w-10 h-10 flex items-center justify-center border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm flex items-center gap-2"
                >
                  {tag}
                  <button
                    onClick={() => handleRemoveTag(tag)}
                    className="text-gray-500 hover:text-gray-700 font-medium"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Images Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4">Images</h2>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
              <div className="flex justify-center mb-3">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-sm font-medium text-gray-700 mb-1">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-500">SVG, PNG, JPG or GIF (max 800x400)</p>
            </div>

            {/* File List */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-gray-500 pb-2 border-b">
                <span className="w-16">Image</span>
                <span className="flex-1 px-4">File name</span>
                <span className="w-16 text-center">Action</span>
              </div>

              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div className="w-16">
                    <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center">
                      <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                  </div>
                  <span className="flex-1 px-4 text-sm text-gray-700">Healthcare_Etiology.png</span>
                  <button className="w-16 flex justify-center text-gray-400 hover:text-red-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
