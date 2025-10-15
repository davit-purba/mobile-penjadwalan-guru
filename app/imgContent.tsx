import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';

interface Holiday {
  day: number;
  month: number;
  year: number;
  name: string;
}

const monthNames = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const dayNames = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']; // Adjusted day names

const generateCalendar = (year: number, month: number): Holiday[] => {
  const holidays: Holiday[] = [
    { day: 1, month: 1, year, name: "Tahun Baru" },
    { day: 22, month: 3, year, name: "Isra Mi'raj" },
    { day: 1, month: 5, year, name: "Hari Buruh" },
    { day: 12, month: 5, year, name: "Ascension of Jesus Christ" },
    { day: 14, month: 5, year, name: "Hari Raya Waisak" },
    { day: 1, month: 6, year, name: "Hari Lahir Pancasila" },
    { day: 20, month: 7, year, name: "Idul Fitri" },
    { day: 21, month: 7, year, name: "Idul Fitri" },
    { day: 10, month: 8, year, name: "Idul Adha" },
    { day: 17, month: 8, year, name: "Tahun Baru Islam" },
    { day: 1, month: 10, year, name: "Hari Kesaktian Pancasila" },
    { day: 25, month: 12, year, name: "Hari Natal" },
    // ... (tanggal-tanggal lainnya)
  ];
  return holidays;
};

const dayContainerSize = 80; // Ubah ukuran sesuai kebutuhan

const getCalendarGrid = (year: number, month: number): { day: number; isCurrentMonth: boolean }[] => {
  const firstDayOfMonth = new Date(year, month - 1, 1).getDay(); // 0-based index
  const daysInMonth = new Date(year, month, 0).getDate();
  const grid = [];

  // Adding previous month days
  const startDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1; // Adjust to start from Monday
  for (let i = startDay; i > 0; i--) {
    const day = new Date(year, month - 2, daysInMonth - i + 1).getDate();
    grid.push({ day, isCurrentMonth: false });
  }

  // Adding current month days
  for (let i = 1; i <= daysInMonth; i++) {
    grid.push({ day: i, isCurrentMonth: true });
  }

  // Adding next month days
  const remainingDays = 7 - (grid.length % 7);
  for (let i = 1; i <= remainingDays; i++) {
    const day = new Date(year, month, i).getDate();
    grid.push({ day, isCurrentMonth: false });
  }

  return grid;
};

const CalendarScreen: React.FC = () => {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth() + 1);
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [selectedHoliday, setSelectedHoliday] = useState<Holiday | null>(null);

  useEffect(() => {
    setHolidays(generateCalendar(currentYear, currentMonth));
  }, [currentYear, currentMonth]);

  const renderDay = ({ item }: { item: { day: number; isCurrentMonth: boolean } }) => {
    const { day, isCurrentMonth } = item;
    const holiday = holidays.find((h) => h.day === day && h.month === currentMonth);
    const formattedDate = `${day}`;

    const handleDayPress = () => {
      setSelectedHoliday(holiday || null);
    };

    return (
      <TouchableOpacity
        style={[
          styles.dayContainer,
          holiday && { backgroundColor: 'red' },
          !isCurrentMonth && { opacity: 0.3 },
        ]}
        onPress={handleDayPress}
      >
        <Text style={[styles.dayText, !isCurrentMonth && { color: 'gray' }]}>{formattedDate}</Text>
      </TouchableOpacity>
    );
  };

  const handlePrevMonth = () => {
    setCurrentMonth((prevMonth) => (prevMonth === 1 ? 12 : prevMonth - 1));
    setCurrentYear((prevYear) => (currentMonth === 1 ? prevYear - 1 : prevYear));
  };

  const handleNextMonth = () => {
    setCurrentMonth((prevMonth) => (prevMonth === 12 ? 1 : prevMonth + 1));
    setCurrentYear((prevYear) => (currentMonth === 12 ? prevYear + 1 : prevYear));
  };

  const handlePrevYear = () => {
    setCurrentYear((prevYear) => prevYear - 1);
  };

  const handleNextYear = () => {
    setCurrentYear((prevYear) => prevYear + 1);
  };

  return (
    
    <View style={styles.container}>
      <View style={[styles.whiteBox, styles.calendarBox]}>
        <View style={styles.yearHeader}>
          <TouchableOpacity onPress={handlePrevYear}>
            <Image source={require('../assets/images/backarrow.png')} style={styles.arrowImage} />
          </TouchableOpacity>
          <Text style={styles.yearHeaderText}>{currentYear}</Text>
          <TouchableOpacity onPress={handleNextYear}>
            <Image source={require('../assets/images/nextarrow.png')} style={styles.arrowImage} />
          </TouchableOpacity>
        </View>
        <View style={styles.header}>
          <TouchableOpacity onPress={handlePrevMonth}>
            <Image source={require('../assets/images/backarrow.png')} style={styles.arrowImage} />
          </TouchableOpacity>
          <Text style={styles.headerText}>{monthNames[currentMonth - 1]}</Text>
          <TouchableOpacity onPress={handleNextMonth}>
            <Image source={require('../assets/images/nextarrow.png')} style={styles.arrowImage} />
          </TouchableOpacity>
        </View>
        <View style={styles.dayNamesContainer}>
          {dayNames.map((day, index) => (
            <Text key={index} style={styles.dayNameText}>
              {day}
            </Text>
          ))}
        </View>
        <FlatList
          data={getCalendarGrid(currentYear, currentMonth)}
          numColumns={7}
          renderItem={renderDay}
          keyExtractor={(item) => item.day.toString()}
        />
      </View>
      {/* <View style={[styles.whiteBox, styles.dateBox]}>
        <Text style={styles.dateLabel}>Bulan</Text>
        <Text style={styles.dateValue}>{monthNames[currentMonth - 1]}</Text>
        <Text style={styles.dateLabel}>Tahun</Text>
        <Text style={styles.dateValue}>{currentYear}</Text>
      </View>
      {selectedHoliday && (
        <View style={[styles.whiteBox, styles.selectedHolidayBox]}>
          <Text style={styles.selectedHolidayLabel}>Hari Libur:</Text>
          <Text style={styles.selectedHolidayName}>{selectedHoliday.name}</Text>
        </View>
      )} */}
    </View>
    
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    marginTop: 20,
    alignItems: 'center',
  },
  whiteBox: {
    backgroundColor: 'white',
  },
  calendarBox: {
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 3,
    shadowRadius: 10,
    elevation: 5,
  },
  yearHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  yearHeaderText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  dayNamesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  dayNameText: {
    fontSize: 16,
    fontWeight: 'bold',
    width: '14%',
    textAlign: 'center',
  },
  dayContainer: {
    width: dayContainerSize,
    height: dayContainerSize,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: dayContainerSize * 0.15, // Konversi radius tepi dari cm ke dp
    margin: 2,
    marginVertical: -6,
    marginHorizontal: -3,
  },
  dayText: {
    fontSize: 16,
  },
  arrowImage: {
    width: 30,
    height: 30,
  },
  dateBox: {
    padding: 20,
    borderRadius: 10,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 5,
  },
  dateLabel: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  dateValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  selectedHolidayBox: {
    padding: 20,
    borderRadius: 10,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 5,
    position: 'absolute',
    top: 20, // Atur posisi sesuai kebutuhan
    right: 20, // Atur posisi sesuai kebutuhan
    width: '40%', // Atur lebar sesuai kebutuhan
  },
  selectedHolidayLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  selectedHolidayName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CalendarScreen;
