async function calculateParkingCost(
  carPlate,
  exitTime,
  barrierSystem,
  ratePerHour = 100
) {
  // 1. Валидация входного номера автомобиля
  if (!carPlate) {
    throw new Error('Не указан номер автомобиля');
  }

  // 2. Запрос времени въезда из внешней системы (Mock-зависимость)
  const entryTime = await barrierSystem.getEntryTime(carPlate);

  // 3. Проверка корректности полученных дат
  if (!(entryTime instanceof Date) || !(exitTime instanceof Date)) {
    throw new Error('Некорректное время');
  }

  const diffMs = exitTime - entryTime;

  // 4. Проверка логической последовательности времени
  if (diffMs < 0) {
    throw new Error('Время выезда раньше времени въезда');
  }

  // Перевод миллисекунд в полные минуты
  const minutes = Math.floor(diffMs / (1000 * 60));

  // 5. Логика из 1: первые 15 минут бесплатно
  if (minutes <= 15) {
    return 0;
  }

  // 6. Округление часов в большую сторону и расчет итоговой стоимости
  const hours = Math.ceil(minutes / 60);
  return hours * ratePerHour;
}

module.exports = calculateParkingCost;