import { BarChart3 } from 'lucide-react'
import { Chart as ChartJs, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ChartOptions } from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { SleepRecord } from './SleepHistory'

interface SleepChartProps {
    sleepRecords: SleepRecord[]
}

ChartJs.defaults.font.family = "'Plus Jakarta Sans', sans-serif"

// register Chart.js components
ChartJs.register (
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
)

const getBarColor = (duration: number) => {
    if (duration < 3) {
        // < 3 hrs - insufficient sleep
        return {
            background: 'rgba(99, 102, 241, 0.8)', // indigo-500
            border: 'rgb(79, 70, 229)', // indigo-600
        }

    } else if (duration >= 7) {
        // ≥ 7 hrs - optimal sleep
        return {
            background: 'rgba(34, 197, 94, 0.8)', // green-500
            border: 'rgb(22, 163, 74)', // green-600
        }

    } else {
        // 3–7 hrs - moderate sleep
        return {
            background: 'rgba(34, 211, 238, 0.8)', // cyan-500
            border: 'rgb(8, 145, 178)', // cyan-600
        }
    }
}

const getQualityEmoji = (quality: string) => {
    const emojis: Record<string, string> = {
        excellent: '😊',
        good: '🙂',
        average: '😐',
        poor: '😔',
        terrible: '😫',
    }

    return emojis[quality] || ''
}

export default function SleepChart({sleepRecords}: SleepChartProps) {
  
    // prepare chart data
    const recentRecords = [...sleepRecords]
                          .sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                          .slice(-7)

    const labels = recentRecords.map(record => 
        new Date(record.date).toLocaleDateString('en-PH', { 
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        })
    )

    // create dataset w/ conditional colors
    const data = {
        labels,
        datasets: [
            {
                label: 'Sleep Duration (Hours)',
                data: recentRecords.map(record => record.duration),
                
                // use individual colors for each bar based on duration
                backgroundColor: recentRecords.map(record => 
                getBarColor(record.duration).background
                ),

                borderColor: recentRecords.map(record => 
                getBarColor(record.duration).border
                ),
                
                borderWidth: 1,
                borderRadius: 4,
                borderSkipped: false,
            }
        ]
    }

    // chart options
    const options: ChartOptions<'bar'> = {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: true, // show legend to explain colors
                labels: {
                color: '#a1a1aa', // zinc-400
                padding: 20,
                usePointStyle: true,
                pointStyle: 'rect',
            
                }
            },
        
            tooltip: {
                backgroundColor: '#18181b', // zinc-900
                titleColor: '#d4d4d8', // zinc-300
                bodyColor: '#fafafa', // zinc-50
                borderColor: '#52525b', // zinc-600
                borderWidth: 1,
                
                callbacks: {
                    label: (context) => {
                        const record = recentRecords[context.dataIndex]
                        const emoji = getQualityEmoji(record.quality)
                        
                        return [
                            `${emoji} ${record.quality.charAt(0).toUpperCase() + record.quality.slice(1)}`,
                            `Duration: ${record.duration}h`,
                            `Recommendation: ${getRecommendation(record.duration)}`
                        ];
                    },
                }
            }
        },

        scales: {
            x: {
                grid: {
                    color: '#3f3f46', // zinc-700
                },
                
                ticks: {
                    color: '#a1a1aa', // zinc-400
                }
            },
            
            y: {
                beginAtZero: true,
                max: 12,
                
                grid: {
                    color: '#3f3f46', // zinc-700
                },
                
                ticks: {
                    color: '#a1a1aa', // zinc-400
                    callback: (value) => `${value}h`,
                    stepSize: 2
                },
                
                // add reference lines for sleep zones
                afterDataLimits: (scale) => {
                    scale.min = 0
                    scale.max = 12
                }
            }
        }
    }

    const getRecommendation = (duration: number): string => {
        if (duration < 3) return 'Very short sleep. Try to get more rest.'
        if (duration >= 3 && duration < 7) return "You're close. Aim for at least 7 hours."
        
        return 'Great job! Keep maintaining this routine.'
    }

    if (sleepRecords.length === 0) {
        return (
            <div className='bg-zinc-800 rounded-2xl p-6 border border-zinc-700'>
                <h3 className='text-xl font-semibold mb-4 flex items-center gap-2'>
                    <BarChart3 size={20} className='text-teal-500' />
                    Sleep Duration Trends
                </h3>

                <div className='h-20 flex items-center justify-center text-neutral-500'>
                    Add sleep records to see your trends.
                </div>
            </div>
        )
    }

    return (
        <div className='bg-zinc-800 rounded-2xl p-6 border border-zinc-700'>
            <h3 className='text-xl font-semibold mb-4 flex items-center gap-2'>
                <BarChart3 size={20} className='text-teal-500' />
                Sleep Duration Trends
            </h3>
        
            <div className='h-64'>
                <Bar data={data} options={options} />
            </div>

            {/* color legend */}
            <div className='flex flex-wrap justify-center gap-4 mt-4 text-sm'>
                <div className='flex items-center gap-2'>
                    <div className='w-3 h-3 bg-cyan-500 rounded'></div>
                    <span className='text-neutral-400'>Optimal (7+ hours)</span>
                </div>
                
                <div className='flex items-center gap-2'>
                    <div className='w-3 h-3 bg-green-500 rounded'></div>
                    <span className='text-neutral-400'>Moderate (3-7 hours)</span>
                </div>
                
                <div className='flex items-center gap-2'>
                    <div className='w-3 h-3 bg-indigo-500 rounded'></div>
                    <span className='text-neutral-400'>Low (&lt; 3 hours)</span>
                </div>
            </div>
        </div>
    )
}
