<?php

namespace App\Services;

use App\Models\CashFlow;
use Illuminate\Support\Facades\DB;

class CashFlowService
{
    /**
     * Catat uang MASUK (penjualan, modal, dll).
     */
    public function recordIn(
        int $storeId,
        float $amount,
        string $description,
        ?string $referenceType = null,
        ?int $referenceId = null
    ): CashFlow {
        return CashFlow::create([
            'store_id' => $storeId,
            'type' => 'in',
            'amount' => $amount,
            'description' => $description,
            'reference_type' => $referenceType,
            'reference_id' => $referenceId,
        ]);
    }

    /**
     * Catat uang KELUAR (pembelian, gaji, operasional, dll).
     */
    public function recordOut(
        int $storeId,
        float $amount,
        string $description,
        ?string $referenceType = null,
        ?int $referenceId = null
    ): CashFlow {
        return CashFlow::create([
            'store_id' => $storeId,
            'type' => 'out',
            'amount' => $amount,
            'description' => $description,
            'reference_type' => $referenceType,
            'reference_id' => $referenceId,
        ]);
    }

    /**
     * Mendapatkan saldo saat ini.
     */
    public function getBalance(int $storeId): float
    {
        $totalIn = CashFlow::where('store_id', $storeId)
            ->where('type', 'in')
            ->sum('amount');

        $totalOut = CashFlow::where('store_id', $storeId)
            ->where('type', 'out')
            ->sum('amount');

        return $totalIn - $totalOut;
    }

    /**
     * Mendapatkan ringkasan arus kas untuk periode tertentu.
     */
    public function getSummary(int $storeId, string $startDate, string $endDate): array
    {
        $totalIn = CashFlow::where('store_id', $storeId)
            ->where('type', 'in')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->sum('amount');

        $totalOut = CashFlow::where('store_id', $storeId)
            ->where('type', 'out')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->sum('amount');

        return [
            'total_in' => $totalIn,
            'total_out' => $totalOut,
            'balance' => $totalIn - $totalOut,
        ];
    }

    /**
     * Mendapatkan data chart arus kas per hari.
     * Output: [{ date, label, in, out }, ...]
     */
    public function getChartData(int $storeId, string $startDate, string $endDate): array
    {
        $cashFlows = CashFlow::where('store_id', $storeId)
            ->whereBetween('created_at', [$startDate . ' 00:00:00', $endDate . ' 23:59:59'])
            ->select(
                DB::raw('DATE(created_at) as date'),
                'type',
                DB::raw('SUM(amount) as total')
            )
            ->groupBy('date', 'type')
            ->orderBy('date')
            ->get();

        // Kelompokkan per tanggal
        $grouped = [];
        foreach ($cashFlows as $cf) {
            $date = $cf->date;
            if (!isset($grouped[$date])) {
                $grouped[$date] = ['in' => 0, 'out' => 0];
            }
            $grouped[$date][$cf->type] = (float) $cf->total;
        }

        // Format untuk chart
        $chartData = [];
        $period = new \DatePeriod(
            new \DateTime($startDate),
            new \DateInterval('P1D'),
            new \DateTime($endDate . ' +1 day')
        );

        foreach ($period as $date) {
            $dateStr = $date->format('Y-m-d');
            $chartData[] = [
                'date' => $dateStr,
                'label' => $date->format('j M'),
                'in' => $grouped[$dateStr]['in'] ?? 0,
                'out' => $grouped[$dateStr]['out'] ?? 0,
            ];
        }

        return $chartData;
    }
}
