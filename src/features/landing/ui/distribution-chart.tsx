import {
    Bar,
    BarChart,
    ResponsiveContainer,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    CartesianGrid,
    Cell,
    LabelList,
} from 'recharts';
import React from 'react';
import {Flex, Typography} from 'antd';

const data = [
    {name: '<40k', value: 66, label: '66', highlighted: false},
    {name: '40-60k', value: 18, label: '18', highlighted: false},
    {name: '60-80k', value: 8, label: '8', highlighted: false},
    {name: '80-100k', value: 4.6, label: 'хз', highlighted: false},
    {name: '100-150k', value: 1.8, label: '1.8', highlighted: true},
    {name: '150-200k', value: 1.1, label: '1.1', highlighted: true},
    {name: '>200k', value: 0.5, label: '0.5', highlighted: true},
];

const colors = {
    normal: '#f43f5e',
    target: '#6d28d9',
    highlight: [
        '#a78bfa',
        '#8b5cf6',
        '#7c3aed',
    ],
    background: '#f8fafc', // slate-50
    grid: '#e2e8f0', // slate-200
    text: '#1e293b', // slate-800
};

export const IncomeDistributionChart = () => (
    <Flex
        vertical
        gap={16}
        style={{
            width: '100%',
            maxWidth: 1200,
            margin: '0 auto',
        }}
    >
        <Typography.Title level={3} style={{textAlign: 'center'}}>
            Распределение ежемесячных доходов в России
        </Typography.Title>
        <Flex gap={16} wrap="wrap" justify="center">
            <ResponsiveContainer width="100%" height={400}>
                <BarChart
                    data={data}
                    layout="horizontal"
                    margin={{top: 20, right: 30, left: 40, bottom: 20}}
                    barSize={30}
                >
                    <CartesianGrid stroke={colors.grid} vertical={false} />
                    <XAxis
                        type="category"
                        dataKey="name"
                        minTickGap={20}
                        tick={{fill: colors.text}}
                        axisLine={{stroke: colors.grid}}
                        tickLine={{stroke: colors.grid}}
                    />
                    <YAxis
                        type="number"
                        width={20}
                        tick={{fill: colors.text}}
                        axisLine={{stroke: colors.grid}}
                        tickLine={{stroke: colors.grid}}
                        tickFormatter={value => `${value}%`}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: colors.background,
                            borderColor: colors.grid,
                            borderRadius: 8,
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                        }}
                        formatter={value => [`${value}%`, 'Доля']}
                        labelFormatter={name => {
                            const item = data.find(d => d.name === name);
                            return item?.highlighted ? `${name} (Целевая)` : name;
                        }}
                    />
                    <Legend
                        payload={[
                            {value: 'Остальные', type: 'square', color: colors.normal},
                            {value: 'Целевая группа', type: 'square', color: colors.target},
                        ]}
                    />
                    <Bar
                        dataKey="value"
                        name="Доля"
                        // eslint-disable-next-line @typescript-eslint/no-magic-numbers
                        radius={[4, 4, 0, 0]}
                    >
                        <LabelList
                            dataKey="label"
                            position="top"
                            offset={2}
                            fill="black"
                        />
                        {data.map((entry, index) => (
                            <Cell
                                // eslint-disable-next-line react/no-array-index-key
                                key={`cell-${index}`}
                                fill={
                                    entry.highlighted
                                        // eslint-disable-next-line @typescript-eslint/no-magic-numbers
                                        ? colors.highlight[Math.min(index - 4, colors.highlight.length - 1)]
                                        : colors.normal
                                }
                                strokeWidth={entry.highlighted ? 1 : 0}
                                stroke={entry.highlighted ? colors.target : 'transparent'}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
            <Typography.Text style={{
                marginTop: 20,
                fontSize: 18,
                maxWidth: 720,
            }}
            >
                Мы провели глубокий анализ одной статьи на Forbes о том, что посчитал Росстат и выяснили, что метим в
                3,4% людей. И нам норм. Вам тоже понравится, если тоже входите в число неспешных, ленивых,
                но дисциплинированных инвесторов.
            </Typography.Text>
        </Flex>
    </Flex>
);
