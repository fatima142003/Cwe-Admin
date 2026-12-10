"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./sliderbar.css";

import {
  LayoutDashboard,
  ClipboardList,
  
  ArrowLeftRight,
  BarChart3,
  Database,
  Settings,
  ChevronDown,
  ChevronUp,
  Package,
  ArrowLeft,
  Landmark,
  Users,
  SlidersHorizontal,
  MapPin,
  Coins,
  Tags,
  FileText,
  ContactRound,
  ShieldCheck,
  UserCog,
  ScrollText,
  Calculator,
  ShieldAlert,
  Warehouse,
  CircleDollarSign,
  ClipboardCheck,
  BookOpen,
  Receipt,
  TrendingUp,
  Banknote,
  FileSpreadsheet,
  ChartNoAxesCombined,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const [openMenu, setOpenMenu] = useState("Reports");
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Orders",
      icon: ClipboardList,
      children: [
        {
          name: "Wholesale Orders",
          path: "/orders/wholesale",
          icon: Package,
        },
        {
          name: "Transfer Orders",
          path: "/orders/transfer",
          icon: ArrowLeftRight,
        },
      ],
    },
    {
      name: "Reports",
      icon: BarChart3,
      children: [
        {
          name: "Ledger",
          path: "/reports/ledger",
              icon: BookOpen,
          children: [
            {
                name:"Vault Ledger",
                path:"/reports/ledger/vault",
                icon: Warehouse,
            },
            {
                name:"Customer Ledger",
                path:"/reports/ledger/customer",
                icon: Users,
            
            },
            {
                name:"Ledger Adjustments",
                path:"/reports/ledger/adjustments",
                icon: SlidersHorizontal,
            },
            {
                name:"CIT Ledger",
                path:"/reports/ledger/cit",
                icon: Banknote,
            },
            {
                name:"Bank Ledger",
                path:"/reports/ledger/bank",
                icon: Landmark,
            },
            {
                name:"Supplier Ledger",
                path:"/reports/ledger/supplier",
                icon: ContactRound,
            },
            {
                name:"Journal Register",
                path:"/reports/ledger/journal",
                icon: Receipt,
            },
            {
                name:"Profit & Loss Ledger",
                path:"/reports/ledger/profit-loss",
                icon: ChartNoAxesCombined,
            }
          ],
        },
        {
          name: "Stock and Reconcillation",
          path: "/reports/stock-reconciliation",
          icon: ClipboardCheck,
          children: [
            {
                name:"Stock Report",
                path:"/reports/stock-reconciliation/stock-report",
                icon: FileSpreadsheet,
            },
            {
                name:"Currency Stock",
                path:"/reports/stock-reconciliation/currency-stock",
                icon: Coins,
            },
            {
                name:"Centrallized Currency Stock",
                path:"/reports/stock-reconciliation/centralized-currency-stock",
                icon: Warehouse,
            },
            {
                name:"Vault Daily Stock Ledger",
                path:"/reports/stock-reconciliation/vault-daily-stock-ledger",
                icon: ClipboardCheck,
            }
            
          ],
          

        },
        {
            name:"Complaince and Audit",
            path:"/reports/complaince-audit",
            icon: ShieldCheck,
            children:[
                {
                    name:"AUSTRAC TTR Report",
                    path:"/reports/complaince-audit/austrac-ttr-report",
                    icon: FileText,
                },
                {
                    name:"Deleted Transactions Report",
                    path:"/reports/complaince-audit/deleted-transactions-report",
                    icon: ScrollText,
                }
            ],
        },
        {
            name:"Transaction and Bussiness",
            path:"/reports/transaction-bussiness",
            icon: TrendingUp,
            children:[
                {
                name:"Transaction Report",
                path:"/reports/transaction-bussiness/transaction-report",
                icon: Receipt,
                },
                {
                    name:"Order Report",
                    path:"/reports/transaction-bussiness/order-report",
                    icon: ClipboardList,
                },
                 {
                    name:"AUD Value Report",
                    path:"/reports/transaction-bussiness/aud-value-report",
                    icon: CircleDollarSign,
                },
                 {
                    name:"Daily Currency Balance Summary",
                    path:"/reports/transaction-bussiness/daily-currency-balance-summary",
                    icon: Coins,
                }, {
                    name:"Daily Balance SheetRReport",
                    path:"/reports/transaction-bussiness/daily-balance-sheet-report",
                    icon: FileSpreadsheet,
                },
                {
                    name:"FX Managment Profile Report",
                    path:"/reports/transaction-bussiness/fx-management-profile-report",
                    icon: TrendingUp,
                }

            ]
        }
      ],
    },
    {
      name: "Management",
      icon: Database,
      children: [
        {
          name: "Wholesale Customers",
          path: "/management/wholesale-customers",
          icon: Users,
        },
        {
          name: "Suppliers",
          path: "/management/suppliers",
          icon: ContactRound,
        },
        {
            name:"Banks",
            path:"/management/banks",
            icon: Landmark,
        },
        {
            name:"Vaults",
            path:"/management/vaults",
            icon: Warehouse,
        },
        {
            name:"Location",
            path:"/management/location",
            icon: MapPin,
        },
        {
            name:"Currencies",
            path:"/management/currencies",
            icon: Coins,
        },
        {
           name:"Rate Profile",
           path:"/management/rate-profile",
           icon: TrendingUp,
        },
        {
            name:"Cost Rules",
            path:"/management/cost-rules",
            icon: SlidersHorizontal,
        },
        {
            name:"Document Masters",
            path:"/management/document-masters",
            icon: FileText,
        }
      ],
    },
    {
      name: "Administration",
      icon: Settings,
      children: [
        {
          name: "Patners",
          path: "/administration/patners",
          icon: Users,
          children: [
            {
                name:"Manage Patners",
                path:"/administration/patners/manage-patners",
                icon: UserCog,
            },
            {
                name:"Patners Category",
                path:"/administration/patners/patners-category",
                icon: Tags,
            }
          ],
        },
        {
          name: "Access & Security",
          path: "/administration/access-security",
          icon: ShieldCheck,
          children: [
            {
                name:"Users",
                path:"/administration/access-security/users",
                icon: Users,
            },
            {
                name:"MFA Settings",
                path:"/administration/access-security/mfa-settings",
                icon: ShieldCheck,
            }
          ],
        },
        {
            name:"System",
            path:"/administration/system",
            icon: Settings,
            children:[
                {
                    name:"System Audit Logs",
                    path:"/administration/system/system-audit-logs",
                    icon: ScrollText,
                },
                 {
                    name:"General Settings",
                    path:"/administration/system/general-settings",
                    icon: Settings,
                },
                {
                    name:"Denomination Master",
                    path:"/administration/system/denomination-master",
                    icon: Calculator,
                },
                {
                    name:"AML Settings",
                    path:"/administration/system/aml-settings",
                    icon: ShieldAlert,
                }

            ],
        }
      ],
    },
  ];

  const toggleMenu = (name) => {
    setOpenMenu(openMenu === name ? null : name);
  };

  const isActive = (path) => pathname === path;

  return (
    <aside className="sliderbar page">
      <div className="sliderbar-header">
        <ArrowLeft size={19} />
        <span>CWE Admin</span>
      </div>
       <nav className="sidebar-menu">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.name}>

              {item.children ? (
                <>
                  <button
                    className={`sidebar-item ${
                      openMenu === item.name ? "menu-open" : ""
                    }`}
                    onClick={() => toggleMenu(item.name)}
                  >
                    <Icon size={18} />

                    <span>{item.name}</span>

                    <span className="menu-arrow">
                      {openMenu === item.name ? (
                        <ChevronUp size={16} />
                      ) : (
                        <ChevronDown size={16} />
                      )}
                    </span>
                  </button>

                  {openMenu === item.name && (
                    <div className="submenu">
                      {item.children.map((child) => {
                        const ChildIcon = child.icon;

                        return (
                          <div key={child.path}>
                            <Link
                              href={child.path}
                              className={`submenu-item ${
                                isActive(child.path) ? "active" : ""
                              }`}
                            >
                              <ChildIcon size={16} />
                              <span>{child.name}</span>
                            </Link>
                            {child.children && (
                              <div className="ledger-children">
                                {child.children.map((ledger) => {
                                  const LedgerIcon = ledger.icon;

                                  return (
                                    <Link
                                      href={ledger.path}
                                      key={ledger.path}
                                      className={`submenu-item ${
                                        isActive(ledger.path) ? "active" : ""
                                      }`}
                                    >
                                      <LedgerIcon size={15} />
                                      <span>{ledger.name}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.path}
                  className={`sidebar-item ${
                    isActive(item.path) ? "active" : ""
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </Link>
              )}

            </div>
          );
        })}
       

      </nav>
      

    </aside>
  );
}
