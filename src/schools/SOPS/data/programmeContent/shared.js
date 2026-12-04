// Shared by every SOPS programme page: the same lab photos and the same fee notes.
import lab1 from "../../../../assets/images/sops/labs/lab-1.jpg";
import lab2 from "../../../../assets/images/sops/labs/lab-2.jpg";
import lab3 from "../../../../assets/images/sops/labs/lab-3.jpg";
import lab4 from "../../../../assets/images/sops/labs/lab-4.jpg";
import lab5 from "../../../../assets/images/sops/labs/lab-5.jpg";
import lab6 from "../../../../assets/images/sops/labs/lab-6.jpg";
import lab7 from "../../../../assets/images/sops/labs/lab-7.jpg";
import lab8 from "../../../../assets/images/sops/labs/lab-8.jpg";

export const labs = {
  heading: "Lab Facility",
  images: [lab1, lab2, lab3, lab4, lab5, lab6, lab7, lab8].map((image) => ({ alt: "Pharmacy", image })),
};

export const feeNotes = {
  itemsHeading: "Note:",
  items: [
    "Admission Form and Prospectus Rs. 1000/- (One Time).",
    "Caution Money Rs. 1000/-",
    "Hostel Fees Rs. 1,10,000/- per annum + 5000 (Deposit Rs 5, 000 at the time of Admission only on refundable basis) Minimum 4 Occupancy",
    "Transportation Fees as applicable based on Route and Pick Up Point.",
    "Uniform Cost Rs. 6000/-"
  ],
};
