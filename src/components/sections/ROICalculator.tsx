import { useState } from "react";
import { Slider } from "@/components/ui/slider";

export const ROICalculator = () => {
  const [clients, setClients] = useState([20]);
  const [revenue, setRevenue] = useState([4000]);
  const [adminSpend, setAdminSpend] = useState([3000]);
  const [softwareSpend, setSoftwareSpend] = useState([400]);

  // Calculations
  const lixenCost = 497; // Agency Pro monthly cost
  
  // Savings
  const adminSavings = adminSpend[0] * 0.75; // 75% admin time saved
  const softwareSavings = softwareSpend[0]; // 100% software replaced
  
  // Growth (assume 1.5 extra clients per month from missed call text-back & lead capture)
  const additionalRevenue = revenue[0] * 1.5; 
  
  const totalValue = adminSavings + softwareSavings + additionalRevenue;
  const netROI = totalValue - lixenCost;

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <section className="section-wrap relative z-10" id="roi-calculator">
      <div className="text-center max-w-[700px] mx-auto mb-16 reveal visible">
        <span className="section-label">Interactive ROI Calculator</span>
        <h2 className="section-title">See Your True Growth Potential</h2>
        <p className="section-sub mx-auto">
          Adjust the sliders below based on your agency's current numbers to see exactly how much time and money RennX Care will save you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-[1100px] mx-auto items-start reveal visible">
        
        {/* Controls */}
        <div className="lg:col-span-3 glass-card p-8 md:p-10 flex flex-col gap-10">
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <label className="font-bold text-sm text-foreground block mb-1">Active Clients</label>
                <span className="text-xs text-muted-foreground">Current census</span>
              </div>
              <span className="font-black text-xl text-primary">{clients[0]}</span>
            </div>
            <Slider
              value={clients}
              onValueChange={setClients}
              max={100}
              min={5}
              step={1}
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <label className="font-bold text-sm text-foreground block mb-1">Avg. Monthly Revenue / Client</label>
                <span className="text-xs text-muted-foreground">Estimated lifetime or monthly value</span>
              </div>
              <span className="font-black text-xl text-primary">{formatCurrency(revenue[0])}</span>
            </div>
            <Slider
              value={revenue}
              onValueChange={setRevenue}
              max={10000}
              min={1000}
              step={100}
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <label className="font-bold text-sm text-foreground block mb-1">Monthly Admin Cost</label>
                <span className="text-xs text-muted-foreground">Staff hours spent on paperwork & intake</span>
              </div>
              <span className="font-black text-xl text-primary">{formatCurrency(adminSpend[0])}</span>
            </div>
            <Slider
              value={adminSpend}
              onValueChange={setAdminSpend}
              max={10000}
              min={0}
              step={100}
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <label className="font-bold text-sm text-foreground block mb-1">Current Software Spend</label>
                <span className="text-xs text-muted-foreground">CRM, e-signs, texting, forms, etc.</span>
              </div>
              <span className="font-black text-xl text-primary">{formatCurrency(softwareSpend[0])}</span>
            </div>
            <Slider
              value={softwareSpend}
              onValueChange={setSoftwareSpend}
              max={2000}
              min={0}
              step={50}
            />
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-2 glass-card p-8 md:p-10 bg-primary/[0.03] border-primary/20 flex flex-col justify-between h-full relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
          
          <div>
            <h3 className="font-montserrat font-bold text-lg text-foreground mb-6">Your Monthly Impact</h3>
            
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-border pb-4">
                <span className="text-sm font-medium text-muted-foreground">Admin Savings (75%)</span>
                <span className="font-bold text-foreground">{formatCurrency(adminSavings)}</span>
              </div>
              
              <div className="flex justify-between items-center border-b border-border pb-4">
                <span className="text-sm font-medium text-muted-foreground">Software Replaced</span>
                <span className="font-bold text-foreground">{formatCurrency(softwareSavings)}</span>
              </div>
              
              <div className="flex justify-between items-center border-b border-border pb-4">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-muted-foreground">New Revenue</span>
                  <span className="text-[10px] text-primary/70 uppercase tracking-wider font-bold mt-1">From Lead Recovery</span>
                </div>
                <span className="font-bold text-foreground">+{formatCurrency(additionalRevenue)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t-2 border-primary/20">
            <span className="text-xs font-bold uppercase tracking-widest text-primary block mb-2">Net Monthly ROI</span>
            <div className="font-montserrat font-black text-5xl text-foreground tracking-tight">
              {formatCurrency(netROI)}
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              *Calculated minus the $497/mo RennX Care Pro investment. Actual results may vary based on implementation and lead volume.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
