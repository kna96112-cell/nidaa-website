"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";

type Language = "ar" | "en";
type Theme = "light" | "dark";

type Order = {
  id: number;
  segment: "public" | "bus";
  vehicleType: string;
  plateNumber: string;
  chassisNumber: string;
  phone: string;
  driverName: string;
  civilId: string;
};

type PrimaryIncident = {
  id: number;
  severity: "low" | "medium" | "high";
  vehicle: string;
  driverName: string;
  location: string;
  time: string;
};

type SecondaryIncident = {
  id: number;
  reason:
    | "tires"
    | "battery"
    | "radiator"
    | "fuel"
    | "stuck";
  vehicle: string;
  location: string;
  time: string;
};

type VehicleLocation = {
  id: number;
  label: string;
  plateNumber: string;
  lat: number;
  lng: number;
};

const initialOrders: Order[] = [
  {
    id: 1,
    segment: "public",
    vehicleType: "دفع رباعي",
    plateNumber: "ع م 1234",
    chassisNumber: "OMN-4X4-2025-0001",
    phone: "+968 9000 1234",
    driverName: "أحمد العامري",
    civilId: "12345678",
  },
  {
    id: 2,
    segment: "bus",
    vehicleType: "حافلة نقل طلاب",
    plateNumber: "م د 5521",
    chassisNumber: "BUS-EDU-2025-5521",
    phone: "+968 9200 5521",
    driverName: "شركة النقل المدرسي",
    civilId: "80012233",
  },
];

const primaryIncidents: PrimaryIncident[] = [
  {
    id: 101,
    severity: "low",
    vehicle: "ع م 1234",
    driverName: "أحمد العامري",
    location: "مسقط - شارع جامعة السلطان قابوس",
    time: "09:12",
  },
  {
    id: 102,
    severity: "medium",
    vehicle: "م د 5521",
    driverName: "سائق الحافلة المدرسية",
    location: "السيب - بالقرب من دوار المعبيلة",
    time: "07:32",
  },
  {
    id: 103,
    severity: "high",
    vehicle: "ر ص 8842",
    driverName: "غير متوفر (بلاغ تلقائي)",
    location: "بركاء - الطريق الساحلي",
    time: "01:48",
  },
];

const secondaryIncidents: SecondaryIncident[] = [
  {
    id: 201,
    reason: "tires",
    vehicle: "ر ع 3321",
    location: "نزوى - محطة وقود نزوى",
    time: "11:10",
  },
  {
    id: 202,
    reason: "battery",
    vehicle: "ع ك 7741",
    location: "صحار - المنطقة الصناعية",
    time: "13:25",
  },
  {
    id: 203,
    reason: "stuck",
    vehicle: "س د 9910",
    location: "ثمريت - طريق صحراوي",
    time: "18:03",
  },
];

const vehicleLocations: VehicleLocation[] = [
  {
    id: 1,
    label: "حافلة طلاب",
    plateNumber: "م د 5521",
    lat: 23.5859,
    lng: 58.4059,
  },
  {
    id: 2,
    label: "مركبة دورية",
    plateNumber: "ر ص 8842",
    lat: 23.6139,
    lng: 58.5453,
  },
  {
    id: 3,
    label: "مركبة صيانة",
    plateNumber: "ع ك 7741",
    lat: 23.6808,
    lng: 58.1899,
  },
];

const labels = {
  ar: {
    pageTitle: "لوحة تحكم نداء (للمسؤولين)",
    welcome:
      "هذه الصفحة مخصصة للمسؤولين لمتابعة الطلبات والبلاغات وحركة المركبات المسجلة في النظام.",
    backToSite: "العودة إلى الصفحة الرئيسية",
    ordersTitle: "طلبات أجهزة نداء",
    ordersSubtitle:
      "قائمة بالطلبات المسجلة مع إمكانية إضافة طلب تجريبي أو حذف طلب.",
    addOrder: "إضافة طلب تجريبي",
    delete: "حذف",
    segmentPublic: "مركبات عامة",
    segmentBus: "حافلات",
    thSegment: "الاستخدام",
    thVehicle: "نوع المركبة",
    thPlate: "رقم المركبة",
    thPhone: "الهاتف",
    thOwner: "السائق / المالك",
    thCivilId: "الرقم المدني",
    thActions: "الإجراءات",
    primaryTitle: "البلاغات الأساسية عن الحوادث",
    primarySubtitle:
      "تصنيف تلقائي لشدّة الحادث (بسيط، متوسط، جسيم) مع بيانات المركبة والموقع.",
    thSeverity: "شدة الحادث",
    thLocation: "موقع الحادث",
    thTime: "الوقت",
    severityLow: "بسيط",
    severityMedium: "متوسط",
    severityHigh: "جسيم",
    secondaryTitle: "البلاغات الثانوية (تعطل المركبة)",
    secondarySubtitle:
      "تظهر أسباب التعطل الشائعة: العجلات، البطارية، الراديتر، البنزين، تغريز السيارة.",
    thReason: "سبب التعطل",
    reasonTires: "العجلات",
    reasonBattery: "البطارية",
    reasonRadiator: "الراديتر",
    reasonFuel: "البنزين",
    reasonStuck: "تغريز المركبة",
    vehiclesTitle: "مواقع المركبات على الخريطة",
    vehiclesSubtitle:
      "خريطة تفاعلية تعرض آخر موقع معروف للمركبات المسجلة في النظام.",
    mapLabel: "خريطة مبنية على OpenStreetMap (يمكن استبدالها لاحقًا بخريطة احترافية مثل Google Maps أو مزود خاص).",
    selectedVehicle: "المركبة المعروضة على الخريطة",
    langArabic: "عربي",
    langEnglish: "English",
    themeLight: "فاتح",
    themeDark: "داكن",
  },
  en: {
    pageTitle: "NIDAA admin console",
    welcome:
      "This dashboard is for authorized operators to monitor orders, incidents, and live vehicle locations.",
    backToSite: "Back to public site",
    ordersTitle: "Device orders",
    ordersSubtitle:
      "List of registered orders. You can add demo orders or remove existing ones.",
    addOrder: "Add demo order",
    delete: "Delete",
    segmentPublic: "Public",
    segmentBus: "Bus fleet",
    thSegment: "Segment",
    thVehicle: "Vehicle type",
    thPlate: "Plate",
    thPhone: "Phone",
    thOwner: "Driver / owner",
    thCivilId: "Civil ID",
    thActions: "Actions",
    primaryTitle: "Primary accident alerts",
    primarySubtitle:
      "Automatic classification of accident severity (minor, medium, severe) with vehicle and location data.",
    thSeverity: "Severity",
    thLocation: "Accident location",
    thTime: "Time",
    severityLow: "Minor",
    severityMedium: "Medium",
    severityHigh: "Severe",
    secondaryTitle: "Secondary breakdown alerts",
    secondarySubtitle:
      "Common breakdown reasons such as tires, battery, radiator, fuel, or stuck in sand.",
    thReason: "Cause",
    reasonTires: "Tires",
    reasonBattery: "Battery",
    reasonRadiator: "Radiator",
    reasonFuel: "Fuel",
    reasonStuck: "Stuck",
    vehiclesTitle: "Registered vehicles map",
    vehiclesSubtitle:
      "Interactive map showing the latest known position of registered vehicles.",
    mapLabel:
      "Map powered by OpenStreetMap (you can later replace with Google Maps or your own GIS provider).",
    selectedVehicle: "Vehicle shown on map",
    langArabic: "Arabic",
    langEnglish: "English",
    themeLight: "Light",
    themeDark: "Dark",
  },
};

export default function AdminPage() {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>("ar");
  const [theme, setTheme] = useState<Theme>("dark");
  const [orders, setOrders] =
    useState<Order[]>(initialOrders);
  const [selectedVehicleId, setSelectedVehicleId] =
    useState<number>(vehicleLocations[0]?.id ?? 1);

  const t = labels[language];

  const selectedVehicle = useMemo(
    () =>
      vehicleLocations.find(
        (v) => v.id === selectedVehicleId,
      ) ?? vehicleLocations[0],
    [selectedVehicleId],
  );

  const handleAddOrder = () => {
    const nextId =
      orders.reduce(
        (max, o) => Math.max(max, o.id),
        0,
      ) + 1;

    const demoOrder: Order = {
      id: nextId,
      segment: "public",
      vehicleType: "مركبة تجربة النظام",
      plateNumber: `ت ج ${nextId
        .toString()
        .padStart(3, "0")}`,
      chassisNumber: `DEMO-NIDAA-${nextId
        .toString()
        .padStart(4, "0")}`,
      phone: "+968 0000 0000",
      driverName: "Demo Fleet",
      civilId: "00000000",
    };

    setOrders((prev) => [...prev, demoOrder]);
  };

  const handleDeleteOrder = (id: number) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const mapUrl = useMemo(() => {
    if (!selectedVehicle) {
      return "";
    }
    const { lat, lng } = selectedVehicle;
    const delta = 0.18;
    const bbox = [
      lng - delta,
      lat - delta,
      lng + delta,
      lat + delta,
    ].join(",");
    const marker = `${lat},${lng}`;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${marker}`;
  }, [selectedVehicle]);

  return (
    <div
      className={`dashboard-page ${theme} ${
        language === "ar" ? "rtl" : "ltr"
      }`}
    >
      <header className="top-bar">
        <div className="top-bar-left">
          <div className="logo-chip">
            <img
              src="/nidaa-logo.jpeg"
              alt="NIDAA logo"
            />
            <div className="logo-chip-text">
              <span>نداء | NIDAA</span>
              <span>
                لوحة تحكم الحوادث والمركبات
              </span>
            </div>
          </div>
          <button
            type="button"
            className="btn-pill"
            onClick={() => router.push("/")}
          >
            <span className="icon-small">
              ⟵
            </span>
            <span>{t.backToSite}</span>
          </button>
        </div>

        <div className="top-bar-right">
          <div className="toggle-group">
            <button
              type="button"
              className={`toggle-button ${
                language === "ar" ? "active" : ""
              }`}
              onClick={() => setLanguage("ar")}
            >
              {t.langArabic}
            </button>
            <button
              type="button"
              className={`toggle-button ${
                language === "en" ? "active" : ""
              }`}
              onClick={() => setLanguage("en")}
            >
              {t.langEnglish}
            </button>
          </div>
          <div className="toggle-group">
            <button
              type="button"
              className={`toggle-button ${
                theme === "light" ? "active" : ""
              }`}
              onClick={() => setTheme("light")}
            >
              {t.themeLight}
            </button>
            <button
              type="button"
              className={`toggle-button ${
                theme === "dark" ? "active" : ""
              }`}
              onClick={() => setTheme("dark")}
            >
              {t.themeDark}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="section">
          <div className="section-header">
            <div className="section-title-block">
              <h3>{t.pageTitle}</h3>
              <p>{t.welcome}</p>
            </div>
          </div>
        </section>

        <section className="dashboard-grid">
          {/* Orders & incidents */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <article className="card">
              <div className="dashboard-card-title">
                <div>
                  <h4>{t.ordersTitle}</h4>
                  <p className="helper-text">
                    {t.ordersSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleAddOrder}
                >
                  {t.addOrder}
                </button>
              </div>
              <div
                style={{
                  overflowX: "auto",
                  marginTop: 8,
                }}
              >
                <table className="table">
                  <thead>
                    <tr>
                      <th>{t.thSegment}</th>
                      <th>{t.thVehicle}</th>
                      <th>{t.thPlate}</th>
                      <th>{t.thPhone}</th>
                      <th>{t.thOwner}</th>
                      <th>{t.thCivilId}</th>
                      <th>{t.thActions}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td>
                          {order.segment === "public"
                            ? t.segmentPublic
                            : t.segmentBus}
                        </td>
                        <td>{order.vehicleType}</td>
                        <td>{order.plateNumber}</td>
                        <td>{order.phone}</td>
                        <td>{order.driverName}</td>
                        <td>{order.civilId}</td>
                        <td>
                          <button
                            type="button"
                            className="btn-ghost"
                            onClick={() =>
                              handleDeleteOrder(
                                order.id,
                              )
                            }
                          >
                            {t.delete}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="card">
              <div className="dashboard-card-title">
                <div>
                  <h4>{t.primaryTitle}</h4>
                  <p className="helper-text">
                    {t.primarySubtitle}
                  </p>
                </div>
              </div>
              <div
                style={{
                  overflowX: "auto",
                  marginTop: 8,
                }}
              >
                <table className="table">
                  <thead>
                    <tr>
                      <th>{t.thSeverity}</th>
                      <th>{t.thPlate}</th>
                      <th>{t.thOwner}</th>
                      <th>{t.thLocation}</th>
                      <th>{t.thTime}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {primaryIncidents.map(
                      (incident) => {
                        let label: string;
                        if (
                          incident.severity === "low"
                        ) {
                          label =
                            t.severityLow;
                        } else if (
                          incident.severity ===
                          "medium"
                        ) {
                          label =
                            t.severityMedium;
                        } else {
                          label =
                            t.severityHigh;
                        }
                        return (
                          <tr
                            key={
                              incident.id
                            }
                          >
                            <td>
                              <span
                                className={`badge-pill ${incident.severity}`}
                              >
                                <span className="badge-pill-dot" />
                                <span>
                                  {label}
                                </span>
                              </span>
                            </td>
                            <td>
                              {incident.vehicle}
                            </td>
                            <td>
                              {
                                incident.driverName
                              }
                            </td>
                            <td>
                              {incident.location}
                            </td>
                            <td>
                              {incident.time}
                            </td>
                          </tr>
                        );
                      },
                    )}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="card">
              <div className="dashboard-card-title">
                <div>
                  <h4>{t.secondaryTitle}</h4>
                  <p className="helper-text">
                    {t.secondarySubtitle}
                  </p>
                </div>
              </div>
              <div
                style={{
                  overflowX: "auto",
                  marginTop: 8,
                }}
              >
                <table className="table">
                  <thead>
                    <tr>
                      <th>{t.thReason}</th>
                      <th>{t.thPlate}</th>
                      <th>{t.thLocation}</th>
                      <th>{t.thTime}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {secondaryIncidents.map(
                      (incident) => {
                        let label: string;
                        if (
                          incident.reason ===
                          "tires"
                        ) {
                          label = t.reasonTires;
                        } else if (
                          incident.reason ===
                          "battery"
                        ) {
                          label =
                            t.reasonBattery;
                        } else if (
                          incident.reason ===
                          "radiator"
                        ) {
                          label =
                            t.reasonRadiator;
                        } else if (
                          incident.reason ===
                          "fuel"
                        ) {
                          label = t.reasonFuel;
                        } else {
                          label =
                            t.reasonStuck;
                        }
                        return (
                          <tr
                            key={
                              incident.id
                            }
                          >
                            <td>{label}</td>
                            <td>
                              {incident.vehicle}
                            </td>
                            <td>
                              {incident.location}
                            </td>
                            <td>
                              {incident.time}
                            </td>
                          </tr>
                        );
                      },
                    )}
                  </tbody>
                </table>
              </div>
            </article>
          </div>

          {/* Map & vehicle list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <article className="card">
              <div className="dashboard-card-title">
                <div>
                  <h4>{t.vehiclesTitle}</h4>
                  <p className="helper-text">
                    {t.vehiclesSubtitle}
                  </p>
                </div>
                <span className="badge-soft">
                  Live GPS demo
                </span>
              </div>

              <div className="map-wrapper">
                {mapUrl && (
                  <iframe
                    src={mapUrl}
                    loading="lazy"
                    title="NIDAA vehicle map"
                  />
                )}
              </div>
              <div className="map-legend">
                <span>{t.mapLabel}</span>
              </div>

              <div className="vehicle-list">
                {vehicleLocations.map(
                  (vehicle) => (
                    <button
                      key={vehicle.id}
                      type="button"
                      className={`vehicle-row ${
                        vehicle.id ===
                        selectedVehicleId
                          ? "active"
                          : ""
                      }`}
                      onClick={() =>
                        setSelectedVehicleId(
                          vehicle.id,
                        )
                      }
                    >
                      <div>
                        <div>
                          {vehicle.label}
                        </div>
                        <div className="vehicle-tag">
                          {vehicle.plateNumber}
                        </div>
                      </div>
                      <div className="vehicle-tag">
                        {t.selectedVehicle}
                      </div>
                    </button>
                  ),
                )}
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
