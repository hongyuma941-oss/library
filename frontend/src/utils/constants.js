export const API_BASE_URL = 'http://localhost:3000/api';

export const BORROW_STATUS = {
  borrowing: '借阅中',
  returned: '已归还',
  overdue: '已逾期',
};

export const RESERVATION_STATUS = {
  waiting: '等待中',
  fulfilled: '已到书',
  cancelled: '已取消',
  expired: '已过期',
};

export const NOTIFICATION_TYPE = {
  arrival: '到书通知',
  overdue: '逾期提醒',
  system: '系统通知',
  renew: '续借提醒',
};

export const CARD_STATUS = {
  normal: '正常',
  suspended: '已停用',
  expired: '已过期',
};
