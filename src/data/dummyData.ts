export const chartData = [
    {
        "_id": 1,
        "days": [
            { "date": "2025-01-01T00:00:00.000Z", "energyGeneratedkWh": 45.2 },
            { "date": "2025-01-02T00:00:00.000Z", "energyGeneratedkWh": 48.5 },
            { "date": "2025-01-03T00:00:00.000Z", "energyGeneratedkWh": 42.1 },
            { "date": "2025-01-04T00:00:00.000Z", "energyGeneratedkWh": 38.9 },
            { "date": "2025-01-05T00:00:00.000Z", "energyGeneratedkWh": 51.2 }
        ]
    },
    {
        "_id": 2,
        "days": [
            { "date": "2025-02-01T00:00:00.000Z", "energyGeneratedkWh": 46.8 },
            { "date": "2025-02-02T00:00:00.000Z", "energyGeneratedkWh": 49.3 }
        ]
    }
];

export const formSchema = {
    "id": "form_maintenance_01",
    "title": "Preventive Maintenance Checklist",
    "sections": [
        {
            "id": "sec_site_info",
            "title": "Site Information",
            "fields": [
                {
                    "id": "f_inverter_serial",
                    "type": "text",
                    "label": "Inverter Serial Number",
                    "placeholder": "Enter serial number",
                    "required": true
                },
                {
                    "id": "f_generation",
                    "type": "number",
                    "label": "Current Generation (kW)",
                    "placeholder": "0.0",
                    "required": true
                }
            ]
        },
        {
            "id": "sec_inspection",
            "title": "Visual Inspection",
            "fields": [
                {
                    "id": "f_panel_condition",
                    "type": "select",
                    "label": "Panel Condition",
                    "options": ["Clean", "Dusty", "Bird Droppings", "Damaged"],
                    "required": true
                },
                {
                    "id": "f_wiring_check",
                    "type": "radio",
                    "label": "Wiring Integrity",
                    "options": ["Intact", "Exposed", "Damaged"],
                    "display": "List"
                },
                {
                    "id": "f_issues",
                    "type": "checkbox",
                    "label": "Issues Observed",
                    "options": ["Shading", "Rusting", "Loose Connections"],
                    "display": "Row"
                }
            ]
        },
        {
            "id": "sec_evidence",
            "title": "Evidence Upload",
            "fields": [
                {
                    "id": "f_site_photo",
                    "type": "file",
                    "label": "Site Photo",
                    "uploadType": "Capture",
                    "uploadFileType": "Image",
                    "required": true
                },
                {
                    "id": "f_docs",
                    "type": "file",
                    "label": "Upload Documents",
                    "uploadType": "Upload",
                    "uploadFileType": "PDF",
                    "numberOfFiles": 2
                }
            ]
        }
    ]
};

export const performanceData = {
    "underPerformingDays": 5,
    "overPerformingDays": 12,
    "daysNoData": 2,
    "normalDays": 10,
    "zeroEnergyDays": 1
};

export const schedule = [
    {
        "id": "visit_101",
        "siteId": "site_01",
        "date": "2025-02-20",
        "time": "09:00 AM",
        "title": "Quarterly Inspection"
    },
    {
        "id": "visit_102",
        "siteId": "site_02",
        "date": "2025-02-21",
        "time": "02:00 PM",
        "title": "Inverter Maintenance"
    }
];

export const sites = [
    {
        "id": "site_01",
        "name": "Bhadla Solar Park",
        "location": { "lat": 27.5362, "lng": 71.9167 },
        "capacity": "2245 MW"
    },
    {
        "id": "site_02",
        "name": "Pavagada Solar Park",
        "location": { "lat": 14.1666, "lng": 77.4333 },
        "capacity": "2050 MW"
    },
    {
        "id": "site_03",
        "name": "Kurnool Ultra Mega Solar Park",
        "location": { "lat": 15.6815, "lng": 78.1516 },
        "capacity": "1000 MW"
    }
];