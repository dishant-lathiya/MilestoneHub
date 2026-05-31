const Transaction = require('../models/Transaction');

exports.getDailyReport = async (req, res) => {
    try {
        const { date } = req.query;
        const targetDate = date ? new Date(date) : new Date();

        // Normalize date to start and end of day
        const startOfDay = new Date(targetDate);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(targetDate);
        endOfDay.setHours(23, 59, 59, 999);

        const stats = await Transaction.aggregate([
            {
                $match: {
                    date: {
                        $gte: startOfDay,
                        $lte: endOfDay
                    }
                }
            },
            {
                $group: {
                    _id: "$type",
                    totalQuantity: { $sum: "$quantity" },
                    totalAmount: { $sum: "$totalAmount" },
                    count: { $sum: 1 }
                }
            }
        ]);

        const report = {
            date: targetDate,
            in: { quantity: 0, amount: 0, count: 0 }, // Supplies Received
            out: { quantity: 0, amount: 0, count: 0 } // Sales
        };

        stats.forEach(stat => {
            if (stat._id === 'IN') {
                report.in = {
                    quantity: stat.totalQuantity,
                    amount: stat.totalAmount,
                    count: stat.count
                };
            } else if (stat._id === 'OUT') {
                report.out = {
                    quantity: stat.totalQuantity,
                    amount: stat.totalAmount,
                    count: stat.count
                };
            }
        });

        // Calculate Profit (Revenue - Cost)
        // Note: This is rough profit based on transaction flow not individual margin
        report.profit = report.out.amount - report.in.amount;

        res.json(report);
    } catch (error) {
        console.error('Error generating report:', error);
        res.status(500).json({ message: 'Error generating report' });
    }
};
