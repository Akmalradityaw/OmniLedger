import { useEffect, useRef } from 'react';
import ApexCharts from 'apexcharts';
import { PieChartIcon } from 'lucide-react';

// Note: lucide-react tidak punya PieChartIcon, ganti pakai chart pie
// Import yang benar:
// import { ChartPie } from 'lucide-react';

export default function PieChart({
    series = [],
    labels = [],
    title,
    type = 'pie',
    height = 350,
    loading = false,
    colors = ['#36D399', '#F87272', '#3B82F6', '#F59E0B', '#8B5CF6', '#EC4899'],
    showLegend = true,
    formatType = 'number',
}) {
    const chartRef = useRef(null);
    const chartInstance = useRef(null);

    const formatValue = (value) => {
        if (value === null || value === undefined || isNaN(value) || value === 'NaN') {
            return formatType === 'currency' ? 'Rp 0' : '0';
        }
        if (formatType === 'currency') {
            return new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0,
            }).format(value);
        }
        return new Intl.NumberFormat('id-ID').format(value);
    };

    useEffect(() => {
        if (loading || !chartRef.current || series.length === 0) return;

        if (chartInstance.current) {
            chartInstance.current.destroy();
        }

        const options = {
            series: series,
            chart: {
                type: type,
                height: height,
                toolbar: {
                    show: true,
                    tools: {
                        download: true,
                    },
                },
                fontFamily: 'Inter, system-ui, sans-serif',
                animations: {
                    enabled: true,
                    easing: 'easeinout',
                    speed: 800,
                },
            },
            labels: labels,
            colors: colors,
            plotOptions: {
                pie: {
                    donut: {
                        size: type === 'donut' ? '60%' : '0%',
                        labels: {
                            show: type === 'donut',
                            total: {
                                show: true,
                                label: 'Total',
                                fontSize: '14px',
                                fontWeight: 600,
                                color: '#374151',
                                formatter: (w) => {
                                    const total = w.globals.seriesTotals.reduce((a, b) => a + b, 0);
                                    return formatValue(total);
                                },
                            },
                            value: {
                                fontSize: '16px',
                                fontWeight: 600,
                                color: '#374151',
                                formatter: (value) => formatValue(parseFloat(value)),
                            },
                        },
                    },
                },
            },
            dataLabels: {
                enabled: true,
                formatter: (value, { seriesIndex, w }) => {
                    const total = w.globals.seriesTotals.reduce((a, b) => a + b, 0);
                    if (total === 0) return '0%';
                    const percentage = (value / total) * 100;
                    // MAX 100%
                    return `${Math.min(percentage, 100).toFixed(1)}%`;
                },
                style: {
                    fontSize: '11px',
                    colors: ['#374151'],
                },
                dropShadow: {
                    enabled: false,
                },
            },
            legend: {
                show: showLegend,
                position: 'bottom',
                fontSize: '13px',
                labels: {
                    colors: '#374151',
                },
                markers: {
                    width: 12,
                    height: 12,
                    radius: 6,
                },
            },
            tooltip: {
                theme: 'light',
                y: {
                    formatter: (value) => formatValue(value),
                    title: {
                        formatter: () => '',
                    },
                },
            },
            stroke: {
                width: 2,
                colors: ['#fff'],
            },
            responsive: [
                {
                    breakpoint: 480,
                    options: {
                        chart: {
                            height: 300,
                        },
                        legend: {
                            position: 'bottom',
                        },
                    },
                },
            ],
        };

        chartInstance.current = new ApexCharts(chartRef.current, options);
        chartInstance.current.render();

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, [series, labels, loading, height, type, colors, showLegend, formatType]);

    return (
        <div className="card bg-base-100 shadow-sm border border-base-300">
            <div className="card-body">
                {title && <h3 className="card-title text-base mb-2">{title}</h3>}

                {loading ? (
                    <div className="flex items-center justify-center" style={{ height: `${height}px` }}>
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                    </div>
                ) : series.length === 0 ? (
                    <div className="flex items-center justify-center" style={{ height: `${height}px` }}>
                        <div className="text-center text-base-content/40">
                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-2 opacity-30">
                                <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                                <path d="M22 12A10 10 0 0 0 12 2v10z" />
                            </svg>
                            <p className="text-sm">Belum ada data</p>
                        </div>
                    </div>
                ) : (
                    <div ref={chartRef} style={{ minHeight: `${height}px` }}></div>
                )}
            </div>
        </div>
    );
}
