
export default function App() {
    const salesData = [
        { id: 1, date: "2023-01-01", product: "Widget A", quantity: 10, unitPrice: 100, total: 1000, customer: "Client X", status: "Completed" },
        { id: 2, date: "2023-01-02", product: "Widget B", quantity: 5, unitPrice: 200, total: 1000, customer: "Client Y", status: "Pending" },
        { id: 3, date: "2023-01-03", product: "Gadget X", quantity: 20, unitPrice: 150, total: 3000, customer: "Client Z", status: "Completed" },
        { id: 4, date: "2023-01-04", product: "Tool Y", quantity: 15, unitPrice: 250, total: 3750, customer: "Client X", status: "Cancelled" },
        { id: 5, date: "2023-01-05", product: "Widget A", quantity: 8, unitPrice: 120, total: 960, customer: "Client Y", status: "Completed" },
        { id: 6, date: "2023-01-06", product: "Widget B", quantity: 12, unitPrice: 180, total: 2160, customer: "Client Z", status: "Pending" },
        { id: 7, date: "2023-01-07", product: "Gadget X", quantity: 25, unitPrice: 140, total: 3500, customer: "Client X", status: "Completed" },
        { id: 8, date: "2023-01-08", product: "Tool Y", quantity: 10, unitPrice: 300, total: 3000, customer: "Client Y", status: "Cancelled" },
        { id: 9, date: "2023-01-09", product: "Widget A", quantity: 18, unitPrice: 110, total: 1980, customer: "Client Z", status: "Completed" },
        { id: 10, date: "2023-01-10", product: "Widget B", quantity: 7, unitPrice: 220, total: 1540, customer: "Client X", status: "Pending" },
        { id: 11, date: "2023-01-11", product: "Gadget X", quantity: 14, unitPrice: 160, total: 2240, customer: "Client Y", status: "Completed" },
        { id: 12, date: "2023-01-12", product: "Tool Y", quantity: 9, unitPrice: 280, total: 2520, customer: "Client Z", status: "Cancelled" },
        { id: 13, date: "2023-01-13", product: "Widget A", quantity: 22, unitPrice: 130, total: 2860, customer: "Client X", status: "Completed" },
        { id: 14, date: "2023-01-14", product: "Widget B", quantity: 6, unitPrice: 190, total: 1140, customer: "Client Y", status: "Pending" },
        { id: 15, date: "2023-01-15", product: "Gadget X", quantity: 30, unitPrice: 170, total: 5100, customer: "Client Z", status: "Completed" },
        { id: 16, date: "2023-01-16", product: "Tool Y", quantity: 11, unitPrice: 260, total: 2860, customer: "Client X", status: "Cancelled" },
        { id: 17, date: "2023-01-17", product: "Widget A", quantity: 13, unitPrice: 140, total: 1820, customer: "Client Y", status: "Completed" },
        { id: 18, date: "2023-01-18", product: "Widget B", quantity: 4, unitPrice: 210, total: 840, customer: "Client Z", status: "Pending" },
        { id: 19, date: "2023-01-19", product: "Gadget X", quantity: 16, unitPrice: 180, total: 2880, customer: "Client X", status: "Completed" },
        { id: 20, date: "2023-01-20", product: "Tool Y", quantity: 8, unitPrice: 290, total: 2320, customer: "Client Y", status: "Cancelled" },
        { id: 21, date: "2023-01-21", product: "Widget A", quantity: 19, unitPrice: 150, total: 2850, customer: "Client Z", status: "Completed" },
        { id: 22, date: "2023-01-22", product: "Widget B", quantity: 3, unitPrice: 200, total: 600, customer: "Client X", status: "Pending" },
        { id: 23, date: "2023-01-23", product: "Gadget X", quantity: 27, unitPrice: 190, total: 5130, customer: "Client Y", status: "Completed" },
        { id: 24, date: "2023-01-24", product: "Tool Y", quantity: 12, unitPrice: 270, total: 3240, customer: "Client Z", status: "Cancelled" },
        { id: 25, date: "2023-01-25", product: "Widget A", quantity: 21, unitPrice: 160, total: 3360, customer: "Client X", status: "Completed" },
        { id: 26, date: "2023-01-26", product: "Widget B", quantity: 5, unitPrice: 230, total: 1150, customer: "Client Y", status: "Pending" },
        { id: 27, date: "2023-01-27", product: "Gadget X", quantity: 17, unitPrice: 200, total: 3400, customer: "Client Z", status: "Completed" },
        { id: 28, date: "2023-01-28", product: "Tool Y", quantity: 7, unitPrice: 310, total: 2170, customer: "Client X", status: "Cancelled" },
        { id: 29, date: "2023-01-29", product: "Widget A", quantity: 24, unitPrice: 170, total: 4080, customer: "Client Y", status: "Completed" },
        { id: 30, date: "2023-01-30", product: "Widget B", quantity: 2, unitPrice: 240, total: 480, customer: "Client Z", status: "Pending" },
        { id: 31, date: "2023-02-01", product: "Gadget X", quantity: 28, unitPrice: 210, total: 5880, customer: "Client X", status: "Completed" },
        { id: 32, date: "2023-02-02", product: "Tool Y", quantity: 13, unitPrice: 320, total: 4160, customer: "Client Y", status: "Cancelled" },
        { id: 33, date: "2023-02-03", product: "Widget A", quantity: 26, unitPrice: 180, total: 4680, customer: "Client Z", status: "Completed" },
        { id: 34, date: "2023-02-04", product: "Widget B", quantity: 1, unitPrice: 250, total: 250, customer: "Client X", status: "Pending" },
        { id: 35, date: "2023-02-05", product: "Gadget X", quantity: 23, unitPrice: 220, total: 5060, customer: "Client Y", status: "Completed" },
        { id: 36, date: "2023-02-06", product: "Tool Y", quantity: 14, unitPrice: 330, total: 4620, customer: "Client Z", status: "Cancelled" },
        { id: 37, date: "2023-02-07", product: "Widget A", quantity: 29, unitPrice: 190, total: 5510, customer: "Client X", status: "Completed" },
        { id: 38, date: "2023-02-08", product: "Widget B", quantity: 4, unitPrice: 260, total: 1040, customer: "Client Y", status: "Pending" },
        { id: 39, date: "2023-02-09", product: "Gadget X", quantity: 18, unitPrice: 230, total: 4140, customer: "Client Z", status: "Completed" },
        { id: 40, date: "2023-02-10", product: "Tool Y", quantity: 6, unitPrice: 340, total: 2040, customer: "Client X", status: "Cancelled" },
        { id: 41, date: "2023-02-11", product: "Widget A", quantity: 31, unitPrice: 200, total: 6200, customer: "Client Y", status: "Completed" },
        { id: 42, date: "2023-02-12", product: "Widget B", quantity: 3, unitPrice: 270, total: 810, customer: "Client Z", status: "Pending" },
        { id: 43, date: "2023-02-13", product: "Gadget X", quantity: 32, unitPrice: 240, total: 7680, customer: "Client X", status: "Completed" },
        { id: 44, date: "2023-02-14", product: "Tool Y", quantity: 15, unitPrice: 350, total: 5250, customer: "Client Y", status: "Cancelled" },
        { id: 45, date: "2023-02-15", product: "Widget A", quantity: 33, unitPrice: 210, total: 6930, customer: "Client Z", status: "Completed" },
        { id: 46, date: "2023-02-16", product: "Widget B", quantity: 2, unitPrice: 280, total: 560, customer: "Client X", status: "Pending" },
        { id: 47, date: "2023-02-17", product: "Gadget X", quantity: 19, unitPrice: 250, total: 4750, customer: "Client Y", status: "Completed" },
        { id: 48, date: "2023-02-18", product: "Tool Y", quantity: 16, unitPrice: 360, total: 5760, customer: "Client Z", status: "Cancelled" },
        { id: 49, date: "2023-02-19", product: "Widget A", quantity: 34, unitPrice: 220, total: 7480, customer: "Client X", status: "Completed" },
        { id: 50, date: "2023-02-20", product: "Widget B", quantity: 1, unitPrice: 290, total: 290, customer: "Client Y", status: "Pending" },
    ];

    let totalSales = 0;
    for (let i = 0; i < salesData.length; i++) {
        totalSales += salesData[i].total;
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="w-full bg-[#003366] text-white py-4 px-6">
                <div className="text-center text-3xl font-bold">Sales Dashboard</div>
            </header>

            <div className="grid grid-cols-3 gap-6 p-6">
                <div className="col-span-1 bg-[#3399] p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold mb-4 text-[#003366]">Sales Data</h2>
                    <ul className="space-y-2">
                        <li>Total Sales: {totalSales} LE</li>
                        <li>Top Product: Widget A</li>
                    </ul>
                </div>

                <div className="col-span-2 bg-[#003366] p-6 rounded-lg shadow-lg overflow-auto max-h-[90vh]" >
                    <h2 className="text-xl font-semibold mb-4 text-white">Sales Table </h2>
                    <table className="w-full text-white border-collapse">
                        <thead>
                            <tr className="border-b border-[#0066]">
                                <th className="p-2 text-left">Date</th>
                                <th className="p-2 text-left">Product</th>
                                <th className="p-2 text-left">Quantity</th>
                                <th className="p-2 text-left">Unit Price</th>
                                <th className="p-2 text-left">Total</th>
                                <th className="p-2 text-left">Customer</th>
                                <th className="p-2 text-left">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {salesData.map((row) => (
                                <tr key={row.id} className="border-b border-[#0066] hover:bg-[#004455]">
                                    <td className="p-2">{row.date}</td>
                                    <td className="p-2">{row.product}</td>
                                    <td className="p-2">{row.quantity}</td>
                                    <td className="p-2">{row.unitPrice} LE</td>
                                    <td className="p-2">{row.total} LE</td>
                                    <td className="p-2">{row.customer}</td>
                                    <td className="p-2">{row.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}


