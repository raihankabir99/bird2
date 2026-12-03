import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AdminCoupon,
  AppointmentStatus,
  CareGuideArticle,
  CareJournalEntry,
  CareNotification,
  CareReminder,
  CustomerInquiry,
  CustomerOrderRecord,
  CustomerPhotoShare,
  CustomerProfile,
  CustomerQuestion,
  CustomerReview,
  HealthRecord,
  InventoryItemState,
  InventoryStatus,
  ModerationStatus,
  OrderStatus,
  PetProfile,
  ProductItem,
  StaffRole,
  StoreAppointment,
} from '../types';
import {
  CARE_GUIDES_CATALOG,
  DEMO_ADDITIONAL_CUSTOMERS,
  DEMO_APPOINTMENTS,
  DEMO_COUPONS,
  DEMO_CUSTOMER_PROFILE,
  DEMO_HEALTH_RECORDS,
  DEMO_INQUIRIES,
  DEMO_INVENTORY,
  DEMO_JOURNAL_ENTRIES,
  DEMO_NOTIFICATIONS,
  DEMO_ORDERS,
  DEMO_PET_PROFILES,
  DEMO_PHOTO_SUBMISSIONS,
  DEMO_QUESTIONS,
  DEMO_REMINDERS,
  DEMO_REVIEWS,
  TODAY_ISO,
} from '../data/careDemoData';
import { PRODUCTS_CATALOG } from '../data/catalog';
import { useStore } from './StoreContext';

const CARE_STORAGE_KEY = 'cozynest_care_portal_v1';
const LEGACY_CARE_STORAGE_KEY = 'bird_lovers_care_portal_v1';

interface PersistedCareState {
  appointments: StoreAppointment[];
  customerProfile: CustomerProfile;
  customers: CustomerProfile[];
  pets: PetProfile[];
  journalEntries: CareJournalEntry[];
  reminders: CareReminder[];
  healthRecords: HealthRecord[];
  savedGuideIds: string[];
  questions: CustomerQuestion[];
  reviews: CustomerReview[];
  photoShares: CustomerPhotoShare[];
  orders: CustomerOrderRecord[];
  inventory: InventoryItemState[];
  adminProducts: ProductItem[];
  coupons: AdminCoupon[];
  inquiries: CustomerInquiry[];
  notifications: CareNotification[];
  careGuides: CareGuideArticle[];
  activeStaffRole: StaffRole;
}

const DEFAULT_CARE_STATE: PersistedCareState = {
  appointments: DEMO_APPOINTMENTS,
  customerProfile: DEMO_CUSTOMER_PROFILE,
  customers: DEMO_ADDITIONAL_CUSTOMERS,
  pets: DEMO_PET_PROFILES,
  journalEntries: DEMO_JOURNAL_ENTRIES,
  reminders: DEMO_REMINDERS,
  healthRecords: DEMO_HEALTH_RECORDS,
  savedGuideIds: ['bird-care-weaning', 'fish-care-cycling'],
  questions: DEMO_QUESTIONS,
  reviews: DEMO_REVIEWS,
  photoShares: DEMO_PHOTO_SUBMISSIONS,
  orders: DEMO_ORDERS,
  inventory: DEMO_INVENTORY,
  adminProducts: PRODUCTS_CATALOG,
  coupons: DEMO_COUPONS,
  inquiries: DEMO_INQUIRIES,
  notifications: DEMO_NOTIFICATIONS,
  careGuides: CARE_GUIDES_CATALOG,
  activeStaffRole: 'Owner / Admin',
};

function loadInitialCareState(): PersistedCareState {
  try {
    const raw =
      localStorage.getItem(CARE_STORAGE_KEY) ??
      localStorage.getItem(LEGACY_CARE_STORAGE_KEY);
    if (!raw) return DEFAULT_CARE_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedCareState>;
    return {
      ...DEFAULT_CARE_STATE,
      ...parsed,
    };
  } catch {
    return DEFAULT_CARE_STATE;
  }
}

interface CareContextValue {
  // Store Appointments
  appointments: StoreAppointment[];
  isSlotTaken: (date: string, timeSlot: string, excludeId?: string) => boolean;
  bookAppointment: (
    payload: Omit<StoreAppointment, 'id' | 'reference' | 'status' | 'isDemo' | 'createdAt'>
  ) => { ok: boolean; appointment?: StoreAppointment; error?: string };
  updateAppointmentStatus: (id: string, status: AppointmentStatus, staffNotes?: string) => void;
  rescheduleAppointment: (id: string, newDate: string, newTimeSlot: string) => boolean;
  addAppointmentStaffNotes: (id: string, staffNotes: string) => void;

  // Customer Profile & Multiple Customers (Admin view)
  customerProfile: CustomerProfile;
  updateCustomerProfile: (patch: Partial<CustomerProfile>) => void;
  customers: CustomerProfile[];

  // Pet Profiles
  pets: PetProfile[];
  addPet: (pet: Omit<PetProfile, 'id' | 'customerId'>) => PetProfile;
  updatePet: (id: string, patch: Partial<PetProfile>) => void;
  deletePet: (id: string) => void;

  // Care Journal
  journalEntries: CareJournalEntry[];
  addJournalEntry: (entry: Omit<CareJournalEntry, 'id' | 'createdAt'>) => CareJournalEntry;
  updateJournalEntry: (id: string, patch: Partial<CareJournalEntry>) => void;
  deleteJournalEntry: (id: string) => void;

  // Reminders & Health Records
  reminders: CareReminder[];
  addReminder: (rem: Omit<CareReminder, 'id' | 'completed'>) => void;
  toggleReminderCompleted: (id: string) => void;
  deleteReminder: (id: string) => void;
  healthRecords: HealthRecord[];
  addHealthRecord: (rec: Omit<HealthRecord, 'id'>) => void;
  deleteHealthRecord: (id: string) => void;

  // Care Guides
  careGuides: CareGuideArticle[];
  savedGuideIds: string[];
  toggleSaveGuide: (guideId: string) => void;
  addCareGuide: (guide: Omit<CareGuideArticle, 'id'>) => void;

  // Community Q&A, Reviews & Photos
  questions: CustomerQuestion[];
  submitQuestion: (payload: {
    authorName: string;
    category: CustomerQuestion['category'];
    productId?: string;
    question: string;
  }) => void;
  answerOrModerateQuestion: (
    id: string,
    patch: { answer?: string; status?: ModerationStatus }
  ) => void;
  deleteQuestion: (id: string) => void;

  reviews: CustomerReview[];
  submitReview: (payload: {
    authorName: string;
    productId: string;
    rating: number;
    title: string;
    body: string;
  }) => void;
  moderateReview: (id: string, status: ModerationStatus) => void;
  deleteReview: (id: string) => void;

  photoShares: CustomerPhotoShare[];
  submitPhotoShare: (payload: {
    authorName: string;
    animalCategory: CustomerPhotoShare['animalCategory'];
    caption: string;
    imageUrl: string;
  }) => void;
  moderatePhotoShare: (id: string, status: ModerationStatus) => void;
  deletePhotoShare: (id: string) => void;

  // Orders
  orders: CustomerOrderRecord[];
  updateOrderStatus: (id: string, status: OrderStatus) => void;

  // Admin Products & Inventory
  adminProducts: ProductItem[];
  addAdminProduct: (prod: Omit<ProductItem, 'id' | 'slug'>) => void;
  updateAdminProduct: (id: string, patch: Partial<ProductItem>) => void;
  inventory: InventoryItemState[];
  updateInventoryItem: (
    productId: string,
    demoStockCount: number,
    status: InventoryStatus
  ) => void;

  // Coupons & Inquiries & Notifications
  coupons: AdminCoupon[];
  addCoupon: (coupon: Omit<AdminCoupon, 'id'>) => void;
  toggleCouponActive: (id: string) => void;

  inquiries: CustomerInquiry[];
  addCustomerInquiry: (payload: {
    category: string;
    customerName: string;
    phone: string;
    message: string;
  }) => void;
  resolveInquiry: (id: string) => void;

  notifications: CareNotification[];
  markNotificationRead: (id: string) => void;

  // Demo Role
  activeStaffRole: StaffRole;
  setActiveStaffRole: (role: StaffRole) => void;
  resetDemoCareData: () => void;
}

const CareContext = createContext<CareContextValue | null>(null);

export const CareProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang, showToast, lastOrder } = useStore();
  const [state, setState] = useState<PersistedCareState>(() => loadInitialCareState());

  useEffect(() => {
    try {
      localStorage.setItem(CARE_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors on large demo photo previews
    }
  }, [state]);

  // Reflect any new checkout order created in ShoppingCartPage into Customer Orders history cleanly
  useEffect(() => {
    if (!lastOrder) return;
    setState((prev) => {
      if (prev.orders.some((o) => o.orderNumber === lastOrder.orderNumber)) {
        return prev;
      }
      const newOrder: CustomerOrderRecord = {
        id: `ord-sess-${Date.now()}`,
        orderNumber: lastOrder.orderNumber,
        customerId: prev.customerProfile.id,
        customerName: lastOrder.customerName,
        phone: lastOrder.phone,
        city: lastOrder.city,
        date: TODAY_ISO,
        items: [
          {
            productId: 'session-bag',
            name: `Bag Summary (${lastOrder.itemCount} items)`,
            quantity: lastOrder.itemCount,
            unitPriceSar: lastOrder.totalSar,
          },
        ],
        totalSar: lastOrder.totalSar,
        fulfillment: lastOrder.fulfillment,
        status: 'Pending',
        isDemo: true,
      };
      return { ...prev, orders: [newOrder, ...prev.orders] };
    });
  }, [lastOrder]);

  const isSlotTaken = (date: string, timeSlot: string, excludeId?: string): boolean => {
    return state.appointments.some(
      (a) =>
        a.id !== excludeId &&
        a.date === date &&
        a.timeSlot === timeSlot &&
        a.status !== 'Cancelled' &&
        a.status !== 'Completed'
    );
  };

  const bookAppointment: CareContextValue['bookAppointment'] = (payload) => {
    if (isSlotTaken(payload.date, payload.timeSlot)) {
      const msg =
        lang === 'ar'
          ? 'هذا الوقت محجوز بالفعل في هذا التاريخ. يرجى اختيار وقت آخر.'
          : 'This time slot is already reserved for that date. Please choose another available slot.';
      showToast(msg);
      return { ok: false, error: msg };
    }

    const reference = `BLV-${Math.floor(2000 + Math.random() * 7999)}`;
    const newAppointment: StoreAppointment = {
      ...payload,
      id: `apt-${Date.now()}`,
      reference,
      status: 'Pending',
      isDemo: true,
      createdAt: TODAY_ISO,
    };

    setState((prev) => ({
      ...prev,
      appointments: [newAppointment, ...prev.appointments],
      notifications: [
        {
          id: `not-${Date.now()}`,
          title: {
            en: `Store Visit Request ${reference} Created (Demo)`,
            ar: `تم إنشاء طلب زيارة المتجر ${reference} (تجريبي)`,
          },
          body: {
            en: `${payload.customerName} requested ${payload.date} at ${payload.timeSlot}. Staff confirmation required.`,
            ar: `طلب ${payload.customerName} زيارة بتاريخ ${payload.date} الساعة ${payload.timeSlot}. بانتظار تأكيد المتجر.`,
          },
          date: TODAY_ISO,
          read: false,
          audience: 'admin',
        },
        ...prev.notifications,
      ],
    }));

    showToast(
      lang === 'ar'
        ? `تم تسجيل طلب زيارة المتجر (${reference})`
        : `Store visit request recorded (${reference})`
    );
    return { ok: true, appointment: newAppointment };
  };

  const updateAppointmentStatus = (
    id: string,
    status: AppointmentStatus,
    staffNotes?: string
  ) => {
    setState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((a) =>
        a.id === id
          ? {
              ...a,
              status,
              staffNotes: staffNotes !== undefined ? staffNotes : a.staffNotes,
            }
          : a
      ),
    }));
    showToast(
      lang === 'ar' ? `تم تحديث حالة الموعد إلى: ${status}` : `Appointment updated to ${status}`
    );
  };

  const rescheduleAppointment = (id: string, newDate: string, newTimeSlot: string): boolean => {
    if (isSlotTaken(newDate, newTimeSlot, id)) {
      showToast(
        lang === 'ar'
          ? 'هذا الوقت محجوز بالفعل، اختر وقتاً آخر.'
          : 'That slot is already reserved. Choose another time.'
      );
      return false;
    }
    setState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((a) =>
        a.id === id
          ? {
              ...a,
              date: newDate,
              timeSlot: newTimeSlot,
              status: 'Pending',
            }
          : a
      ),
    }));
    showToast(
      lang === 'ar'
        ? `تم تقديم طلب إعادة جدولة الموعد إلى ${newDate} (${newTimeSlot})`
        : `Reschedule requested for ${newDate} at ${newTimeSlot}`
    );
    return true;
  };

  const addAppointmentStaffNotes = (id: string, staffNotes: string) => {
    setState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((a) => (a.id === id ? { ...a, staffNotes } : a)),
    }));
    showToast(lang === 'ar' ? 'تم حفظ ملاحظة الموظف' : 'Staff note saved');
  };

  const updateCustomerProfile = (patch: Partial<CustomerProfile>) => {
    setState((prev) => {
      const updated = { ...prev.customerProfile, ...patch };
      return {
        ...prev,
        customerProfile: updated,
        customers: prev.customers.map((c) => (c.id === updated.id ? updated : c)),
      };
    });
    showToast(lang === 'ar' ? 'تم تحديث الملف الشخصي (تجريبي)' : 'Demo profile updated');
  };

  const addPet: CareContextValue['addPet'] = (pet) => {
    const next: PetProfile = {
      ...pet,
      id: `pet-${Date.now()}`,
      customerId: state.customerProfile.id,
    };
    setState((prev) => ({ ...prev, pets: [next, ...prev.pets] }));
    showToast(lang === 'ar' ? `تمت إضافة ملف ${pet.name}` : `Added pet profile for ${pet.name}`);
    return next;
  };

  const updatePet = (id: string, patch: Partial<PetProfile>) => {
    setState((prev) => ({
      ...prev,
      pets: prev.pets.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
    showToast(lang === 'ar' ? 'تم تحديث بيانات الحيوان الأليف' : 'Pet profile updated');
  };

  const deletePet = (id: string) => {
    setState((prev) => ({
      ...prev,
      pets: prev.pets.filter((p) => p.id !== id),
    }));
    showToast(lang === 'ar' ? 'تم حذف الملف' : 'Pet profile removed');
  };

  const addJournalEntry: CareContextValue['addJournalEntry'] = (entry) => {
    const next: CareJournalEntry = {
      ...entry,
      id: `jrn-${Date.now()}`,
      createdAt: TODAY_ISO,
    };
    setState((prev) => ({ ...prev, journalEntries: [next, ...prev.journalEntries] }));
    showToast(lang === 'ar' ? 'تم حفظ تدوينة الرعاية' : 'Care journal entry saved');
    return next;
  };

  const updateJournalEntry = (id: string, patch: Partial<CareJournalEntry>) => {
    setState((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.map((j) => (j.id === id ? { ...j, ...patch } : j)),
    }));
    showToast(lang === 'ar' ? 'تم تعديل تدوينة الرعاية' : 'Journal entry updated');
  };

  const deleteJournalEntry = (id: string) => {
    setState((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((j) => j.id !== id),
    }));
    showToast(lang === 'ar' ? 'تم حذف التدوينة' : 'Journal entry deleted');
  };

  const addReminder: CareContextValue['addReminder'] = (rem) => {
    const next: CareReminder = { ...rem, id: `rem-${Date.now()}`, completed: false };
    setState((prev) => ({ ...prev, reminders: [next, ...prev.reminders] }));
    showToast(lang === 'ar' ? 'تمت إضافة التذكير' : 'Care reminder added');
  };

  const toggleReminderCompleted = (id: string) => {
    setState((prev) => ({
      ...prev,
      reminders: prev.reminders.map((r) =>
        r.id === id ? { ...r, completed: !r.completed } : r
      ),
    }));
  };

  const deleteReminder = (id: string) => {
    setState((prev) => ({ ...prev, reminders: prev.reminders.filter((r) => r.id !== id) }));
  };

  const addHealthRecord: CareContextValue['addHealthRecord'] = (rec) => {
    const next: HealthRecord = { ...rec, id: `hr-${Date.now()}` };
    setState((prev) => ({ ...prev, healthRecords: [next, ...prev.healthRecords] }));
    showToast(lang === 'ar' ? 'تمت إضافة السجل الشخصي' : 'Personal health record saved');
  };

  const deleteHealthRecord = (id: string) => {
    setState((prev) => ({
      ...prev,
      healthRecords: prev.healthRecords.filter((r) => r.id !== id),
    }));
  };

  const toggleSaveGuide = (guideId: string) => {
    const exists = state.savedGuideIds.includes(guideId);
    setState((prev) => ({
      ...prev,
      savedGuideIds: exists
        ? prev.savedGuideIds.filter((g) => g !== guideId)
        : [guideId, ...prev.savedGuideIds],
    }));
    showToast(
      exists
        ? lang === 'ar'
          ? 'تمت إزالة الدليل من المحفوظات'
          : 'Removed from Saved Care Guides'
        : lang === 'ar'
        ? 'تم حفظ الدليل في بوابتك'
        : 'Saved to your Care Guides'
    );
  };

  const addCareGuide: CareContextValue['addCareGuide'] = (guide) => {
    const next: CareGuideArticle = { ...guide, id: `guide-${Date.now()}` };
    setState((prev) => ({ ...prev, careGuides: [next, ...prev.careGuides] }));
    showToast(lang === 'ar' ? 'تمت إضافة دليل الرعاية' : 'Care guide added');
  };

  const submitQuestion: CareContextValue['submitQuestion'] = (payload) => {
    const next: CustomerQuestion = {
      id: `q-${Date.now()}`,
      ...payload,
      date: TODAY_ISO,
      status: 'pending',
      isDemo: true,
    };
    setState((prev) => ({ ...prev, questions: [next, ...prev.questions] }));
    showToast(
      lang === 'ar'
        ? 'تم إرسال سؤالك للمراجعة قبل النشر'
        : 'Question submitted for staff moderation'
    );
  };

  const answerOrModerateQuestion: CareContextValue['answerOrModerateQuestion'] = (id, patch) => {
    setState((prev) => ({
      ...prev,
      questions: prev.questions.map((q) => (q.id === id ? { ...q, ...patch } : q)),
    }));
    showToast(lang === 'ar' ? 'تم تحديث السؤال' : 'Question moderation updated');
  };

  const deleteQuestion = (id: string) => {
    setState((prev) => ({ ...prev, questions: prev.questions.filter((q) => q.id !== id) }));
    showToast(lang === 'ar' ? 'تم حذف السؤال' : 'Question removed');
  };

  const submitReview: CareContextValue['submitReview'] = (payload) => {
    const next: CustomerReview = {
      id: `rev-${Date.now()}`,
      ...payload,
      date: TODAY_ISO,
      verifiedPurchase: false, // Never mark Verified Purchase without real backend proof
      status: 'pending',
      isDemo: true,
    };
    setState((prev) => ({ ...prev, reviews: [next, ...prev.reviews] }));
    showToast(
      lang === 'ar'
        ? 'تم استلام تقييمك وهو قيد مراجعة المشرف'
        : 'Review submitted — awaiting moderator approval'
    );
  };

  const moderateReview = (id: string, status: ModerationStatus) => {
    setState((prev) => ({
      ...prev,
      reviews: prev.reviews.map((r) => (r.id === id ? { ...r, status } : r)),
    }));
    showToast(lang === 'ar' ? `حالة التقييم: ${status}` : `Review status set to ${status}`);
  };

  const deleteReview = (id: string) => {
    setState((prev) => ({ ...prev, reviews: prev.reviews.filter((r) => r.id !== id) }));
    showToast(lang === 'ar' ? 'تم حذف التقييم' : 'Review deleted');
  };

  const submitPhotoShare: CareContextValue['submitPhotoShare'] = (payload) => {
    const next: CustomerPhotoShare = {
      id: `pho-${Date.now()}`,
      ...payload,
      date: TODAY_ISO,
      status: 'pending',
      isDemo: true,
    };
    setState((prev) => ({ ...prev, photoShares: [next, ...prev.photoShares] }));
    showToast(
      lang === 'ar'
        ? 'تم إرسال الصورة للمراجعة قبل عرضها للعامة'
        : 'Photo submitted for staff moderation before public display'
    );
  };

  const moderatePhotoShare = (id: string, status: ModerationStatus) => {
    setState((prev) => ({
      ...prev,
      photoShares: prev.photoShares.map((p) => (p.id === id ? { ...p, status } : p)),
    }));
    showToast(lang === 'ar' ? `حالة الصورة: ${status}` : `Photo status set to ${status}`);
  };

  const deletePhotoShare = (id: string) => {
    setState((prev) => ({
      ...prev,
      photoShares: prev.photoShares.filter((p) => p.id !== id),
    }));
    showToast(lang === 'ar' ? 'تم حذف الصورة' : 'Photo removed');
  };

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === id ? { ...o, status } : o)),
    }));
    showToast(lang === 'ar' ? `تم تحديث حالة الطلب إلى ${status}` : `Order status: ${status}`);
  };

  const addAdminProduct: CareContextValue['addAdminProduct'] = (prod) => {
    const slug = prod.name.en
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const id = `prod-${Date.now()}`;
    const newProduct: ProductItem = {
      ...prod,
      id,
      slug: slug || id,
    };
    setState((prev) => ({
      ...prev,
      adminProducts: [newProduct, ...prev.adminProducts],
      inventory: [
        {
          productId: id,
          sku: `BL-NEW-${String(prev.inventory.length + 101)}`,
          demoStockCount: 0,
          status: 'Out of Stock',
        },
        ...prev.inventory,
      ],
    }));
    showToast(lang === 'ar' ? 'تمت إضافة المنتج (تجريبي)' : 'Demo product added');
  };

  const updateAdminProduct = (id: string, patch: Partial<ProductItem>) => {
    setState((prev) => ({
      ...prev,
      adminProducts: prev.adminProducts.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
    showToast(lang === 'ar' ? 'تم تحديث بيانات المنتج' : 'Product updated');
  };

  const updateInventoryItem = (
    productId: string,
    demoStockCount: number,
    status: InventoryStatus
  ) => {
    setState((prev) => ({
      ...prev,
      inventory: prev.inventory.map((i) =>
        i.productId === productId ? { ...i, demoStockCount, status } : i
      ),
    }));
    showToast(lang === 'ar' ? 'تم تحديث المخزون التجريبي' : 'Inventory updated');
  };

  const addCoupon: CareContextValue['addCoupon'] = (coupon) => {
    setState((prev) => ({
      ...prev,
      coupons: [{ ...coupon, id: `cpn-${Date.now()}` }, ...prev.coupons],
    }));
    showToast(lang === 'ar' ? 'تمت إضافة القسيمة' : 'Coupon created');
  };

  const toggleCouponActive = (id: string) => {
    setState((prev) => ({
      ...prev,
      coupons: prev.coupons.map((c) => (c.id === id ? { ...c, active: !c.active } : c)),
    }));
  };

  const addCustomerInquiry: CareContextValue['addCustomerInquiry'] = (payload) => {
    const next: CustomerInquiry = {
      id: `inq-${Date.now()}`,
      ...payload,
      date: TODAY_ISO,
      status: 'Open',
      isDemo: true,
    };
    setState((prev) => ({ ...prev, inquiries: [next, ...prev.inquiries] }));
  };

  const resolveInquiry = (id: string) => {
    setState((prev) => ({
      ...prev,
      inquiries: prev.inquiries.map((inq) =>
        inq.id === id ? { ...inq, status: inq.status === 'Open' ? 'Resolved' : 'Open' } : inq
      ),
    }));
    showToast(lang === 'ar' ? 'تم تحديث حالة الاستفسار' : 'Inquiry status updated');
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const setActiveStaffRole = (role: StaffRole) => {
    setState((prev) => ({ ...prev, activeStaffRole: role }));
    showToast(
      lang === 'ar' ? `تم التبديل إلى دور: ${role} (تجريبي)` : `Switched demo role to ${role}`
    );
  };

  const resetDemoCareData = () => {
    setState(DEFAULT_CARE_STATE);
    showToast(lang === 'ar' ? 'تمت استعادة البيانات التجريبية' : 'Demo portal data reset');
  };

  const value = useMemo<CareContextValue>(
    () => ({
      appointments: state.appointments,
      isSlotTaken,
      bookAppointment,
      updateAppointmentStatus,
      rescheduleAppointment,
      addAppointmentStaffNotes,
      customerProfile: state.customerProfile,
      updateCustomerProfile,
      customers: state.customers,
      pets: state.pets,
      addPet,
      updatePet,
      deletePet,
      journalEntries: state.journalEntries,
      addJournalEntry,
      updateJournalEntry,
      deleteJournalEntry,
      reminders: state.reminders,
      addReminder,
      toggleReminderCompleted,
      deleteReminder,
      healthRecords: state.healthRecords,
      addHealthRecord,
      deleteHealthRecord,
      careGuides: state.careGuides,
      savedGuideIds: state.savedGuideIds,
      toggleSaveGuide,
      addCareGuide,
      questions: state.questions,
      submitQuestion,
      answerOrModerateQuestion,
      deleteQuestion,
      reviews: state.reviews,
      submitReview,
      moderateReview,
      deleteReview,
      photoShares: state.photoShares,
      submitPhotoShare,
      moderatePhotoShare,
      deletePhotoShare,
      orders: state.orders,
      updateOrderStatus,
      adminProducts: state.adminProducts,
      addAdminProduct,
      updateAdminProduct,
      inventory: state.inventory,
      updateInventoryItem,
      coupons: state.coupons,
      addCoupon,
      toggleCouponActive,
      inquiries: state.inquiries,
      addCustomerInquiry,
      resolveInquiry,
      notifications: state.notifications,
      markNotificationRead,
      activeStaffRole: state.activeStaffRole,
      setActiveStaffRole,
      resetDemoCareData,
    }),
    [state, lang]
  );

  return <CareContext.Provider value={value}>{children}</CareContext.Provider>;
};

export function useCare(): CareContextValue {
  const ctx = useContext(CareContext);
  if (!ctx) throw new Error('useCare must be used inside CareProvider');
  return ctx;
}
