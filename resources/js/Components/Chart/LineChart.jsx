import { useEffect, useRef } from 'react';
import ApexCharts from 'apexcharts';
import { Activity } from 'lucide-react';

export default function LineChart({
    series = [],
    categories = [],
    title,
    height = 350,
    loading = false,
    colors = ['#36D399', '#F87272', '#3B82F6'],
    yaxisLabel = '',
    showDataLabels = false,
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
                type: 'line',
                height: height,
                toolbar: {
                    show: true,
                    tools: {
                        download: true,
                        selection: false,
                        zoom: false,
                        zoomin: false,
                        zoomout: false,
                        pan: false,
                        reset: false,
                    },
                },
                fontFamily: 'Inter, system-ui, sans-serif',
                animations: {
                    enabled: true,
                    easing: 'easeinout',
                    speed: 800,
                },
            },
            colors: colors,
            dataLabels: {
                enabled: showDataLabels,
                formatter: (value) => formatValue(value),
            },
            stroke: {
                curve: 'smooth',
                width: 3,
            },
            grid: {
                borderColor: '#E5E7EB',
                strokeDashArray: 4,
                xaxis: {
                    lines: {
                        show: false,
                    },
                },
            },
            markers: {
                size: 4,
                colors: colors,
                strokeColors: '#fff',
                strokeWidth: 2,
                hover: {
                    size: 7,
                },
            },
            xaxis: {
                categories: categories,
                labels: {
                    style: {
                        colors: '#6B7280',
                        fontSize: '12px',
                    },
                },
                axisBorder: {
                    show: false,
                },
                axisTicks: {
                    show: false,
                },
            },
            yaxis: {
                labels: {
                    style: {
                        colors: '#6B7280',
                        fontSize: '12px',
                    },
                    formatter: (value) => formatValue(value),
                },
                title: {
                    text: yaxisLabel,
                    style: {
                        color: '#6B7280',
                        fontSize: '12px',
                    },
                },
            },
            tooltip: {
                theme: 'light',
                y: {
                    formatter: (value) => formatValue(value),
                },
            },
            legend: {
                position: 'top',
                horizontalAlign: 'right',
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
        };

        chartInstance.current = new ApexCharts(chartRef.current, options);
        chartInstance.current.render();

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, [series, categories, loading, height, colors, yaxisLabel, showDataLabels, formatType]);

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
                            <Activity className="w-12 h-12 mx-auto mb-2 opacity-30" />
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
