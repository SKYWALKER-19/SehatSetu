import { useEffect, useState } from "react";
import { Search, CheckCircle, XCircle, Pill } from "lucide-react";

export default function MedicalDashboard(){

  











    return(
<div className="p-8 bg-gradient-to-b from-white to-green-50 min-h-screen">
    <div className="text-3xl font-bold text-green-700 mb-6 flex items-center gap-2">
        <div className="w-8 h-8 text-green-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>
        </div>
        Pharmacy Medicine Management
    </div>

    <div className="mb-6 flex items-center border rounded-lg px-4 py-2 bg-white shadow-sm">
        <div className="text-gray-500 mr-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        </div>
        <input type="text" placeholder="Search medicine..." className="w-full outline-none" />
    </div>

    <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="w-full text-left border-collapse">
            <thead className="bg-green-100">
                <tr>
                    <th className="p-3 font-semibold text-green-700">Medicine Name</th>
                    <th className="p-3 font-semibold text-green-700">Brand</th>
                    <th className="p-3 font-semibold text-green-700">Dosage Form</th>
                    <th className="p-3 font-semibold text-green-700">Strength</th>
                    <th className="p-3 font-semibold text-green-700">Last Updated</th>
                    <th className="p-3 font-semibold text-green-700">Quantity Left</th>
                    <th className="p-3 font-semibold text-green-700">Actions</th>
                </tr>
            </thead>
            <tbody>
                <tr className="border-t hover:bg-gray-50">
                    <td className="p-3 font-medium">Paracetamol</td>
                    <td className="p-3 text-gray-600">Crocin</td>
                    <td className="p-3 text-gray-600">Tablet</td>
                    <td className="p-3 text-gray-600">500mg</td>
                    <td className="p-3 text-gray-500 text-sm">2024-09-02</td>
                    <td className="p-3">
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">150</span>
                    </td>
                    <td className="p-3">
                        <div className="flex items-center gap-2">
                            <button className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors font-bold text-lg">
                                −
                            </button>
                            <button className="w-8 h-8 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center transition-colors font-bold text-lg">
                                +
                            </button>
                        </div>
                    </td>
                </tr>
                
                <tr className="border-t hover:bg-gray-50">
                    <td className="p-3 font-medium">Amoxicillin</td>
                    <td className="p-3 text-gray-600">Amoxil</td>
                    <td className="p-3 text-gray-600">Capsule</td>
                    <td className="p-3 text-gray-600">250mg</td>
                    <td className="p-3 text-gray-500 text-sm">2024-09-01</td>
                    <td className="p-3">
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">75</span>
                    </td>
                    <td className="p-3">
                        <div className="flex items-center gap-2">
                            <button className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors font-bold text-lg">
                                −
                            </button>
                            <button className="w-8 h-8 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center transition-colors font-bold text-lg">
                                +
                            </button>
                        </div>
                    </td>
                </tr>
                
                <tr className="border-t hover:bg-gray-50">
                    <td className="p-3 font-medium">Ibuprofen</td>
                    <td className="p-3 text-gray-600">Advil</td>
                    <td className="p-3 text-gray-600">Tablet</td>
                    <td className="p-3 text-gray-600">200mg</td>
                    <td className="p-3 text-gray-500 text-sm">2024-08-30</td>
                    <td className="p-3">
                        <span className="inline-block px-3 py-1 bg-red-100 text-red-600 rounded-full font-medium">0</span>
                    </td>
                    <td className="p-3">
                        <div className="flex items-center gap-2">
                            <button className="w-8 h-8 bg-red-300 hover:bg-red-400 text-white rounded-full flex items-center justify-center transition-colors opacity-50 cursor-not-allowed font-bold text-lg">
                                −
                            </button>
                            <button className="w-8 h-8 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center transition-colors font-bold text-lg">
                                +
                            </button>
                        </div>
                    </td>
                </tr>
                
                <tr className="border-t hover:bg-gray-50">
                    <td className="p-3 font-medium">Cetirizine</td>
                    <td className="p-3 text-gray-600">Zyrtec</td>
                    <td className="p-3 text-gray-600">Syrup</td>
                    <td className="p-3 text-gray-600">5mg/5ml</td>
                    <td className="p-3 text-gray-500 text-sm">2024-09-03</td>
                    <td className="p-3">
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">28</span>
                    </td>
                    <td className="p-3">
                        <div className="flex items-center gap-2">
                            <button className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors font-bold text-lg">
                                −
                            </button>
                            <button className="w-8 h-8 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center transition-colors font-bold text-lg">
                                +
                            </button>
                        </div>
                    </td>
                </tr>
                
                <tr className="border-t hover:bg-gray-50">
                    <td className="p-3 font-medium">Metformin</td>
                    <td className="p-3 text-gray-600">Glucophage</td>
                    <td className="p-3 text-gray-600">Tablet</td>
                    <td className="p-3 text-gray-600">850mg</td>
                    <td className="p-3 text-gray-500 text-sm">2024-09-04</td>
                    <td className="p-3">
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">120</span>
                    </td>
                    <td className="p-3">
                        <div className="flex items-center gap-2">
                            <button className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors font-bold text-lg">
                                −
                            </button>
                            <button className="w-8 h-8 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center transition-colors font-bold text-lg">
                                +
                            </button>
                        </div>
                    </td>
                </tr>
                
                <tr className="border-t hover:bg-gray-50">
                    <td className="p-3 font-medium">Aspirin</td>
                    <td className="p-3 text-gray-600">Dispirin</td>
                    <td className="p-3 text-gray-600">Tablet</td>
                    <td className="p-3 text-gray-600">75mg</td>
                    <td className="p-3 text-gray-500 text-sm">2024-08-28</td>
                    <td className="p-3">
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">95</span>
                    </td>
                    <td className="p-3">
                        <div className="flex items-center gap-2">
                            <button  className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors font-bold text-lg">
                                −
                            </button>
                            <button  className="w-8 h-8 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center transition-colors font-bold text-lg">
                                +
                            </button>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>

    <div className="mt-6 flex justify-between items-center text-sm text-gray-500">
        <div>Showing 6 of 6 medicines</div>
        <div className="flex items-center gap-2">
            <span>Stock Status:</span>
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Available</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>Out of Stock</span>
                </div>
            </div>
        </div>
    </div>
</div>
    )
}