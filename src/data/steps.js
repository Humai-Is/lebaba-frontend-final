const steps = [
    {
        status: 'მოლოდინში',
        label: 'მოლოდინში',
        description: 'თქვენი შეკვეთა შექმნილია და ელოდება დამუშავებას.',
        icon: { iconName: 'time-line', bgColor: 'red-500', textColor: 'gray-800'},
    },
    {
        status: 'მუშავდება',
        label: 'მუშავდება',
        description: 'თქვენი შეკვეთა ამჟამად მუშავდება.',
        icon: { iconName: 'loader-line', bgColor: 'yellow-800', textColor: 'yellow-800'},
    },
    {
        status: 'გაგზავნილია',
        label: 'გაგზავნილია',
        description: 'თქვენი შეკვეთა გაგზავნილია.',
        icon: { iconName: 'truck-line', bgColor: 'blue-800', textColor: 'blue-800'},
    },
    {
        status: 'დასრულებულია',
        label: 'დასრულებულია',
        description: 'თქვენი შეკვეთა წარმატებით დასრულდა.',
        icon: { iconName: 'check-line', bgColor: 'green-800', textColor: 'green-900'},
    },
];

// timeline steps
const iconBgColor = isCompleted || isCurrent ? `bg-${icon.bgColor}` : 'bg-gray-100';
  const iconTextColor = isCompleted || isCurrent ? 'text-white' : `text-${icon.textColor}`;
  const connectorColor = isCompleted ? 'bg-blue-500' : 'bg-gray-200';
  const labelTextColor = isCompleted || isCurrent ? 'text-gray-900' : 'text-gray-500';
  const descriptionTextColor = isCompleted || isCurrent ? 'text-gray-900' : 'text-gray-500';