// Lab photos and fee notes shared by the SOD programme pages.
import fa1 from "../../../../assets/images/sod/labs/fashion-1.jpg";
import fa2 from "../../../../assets/images/sod/labs/fashion-2.jpg";
import fa3 from "../../../../assets/images/sod/labs/fashion-3.jpg";
import fa4 from "../../../../assets/images/sod/labs/fashion-4.jpg";
import fa5 from "../../../../assets/images/sod/labs/fashion-5.jpg";
import fa6 from "../../../../assets/images/sod/labs/fashion-6.jpg";
import fa7 from "../../../../assets/images/sod/labs/fashion-7.jpg";
import fa8 from "../../../../assets/images/sod/labs/fashion-8.jpg";
import id1 from "../../../../assets/images/sod/labs/interior-1.jpg";
import id2 from "../../../../assets/images/sod/labs/interior-2.jpg";
import co1 from "../../../../assets/images/sod/labs/cosmetology-1.jpg";
import co2 from "../../../../assets/images/sod/labs/cosmetology-2.jpg";
import co3 from "../../../../assets/images/sod/labs/cosmetology-3.jpg";
import co4 from "../../../../assets/images/sod/labs/cosmetology-4.jpg";

const gallery = (images, alt) => ({ heading: "Lab Facility", images: images.map((image) => ({ alt, image })) });

export const labsFashion = gallery([fa1, fa2, fa3, fa4, fa5, fa6, fa7, fa8], "B.des School Of Design");
export const labsInterior = gallery([id1, id2], "interior space Design School Of Design");
export const labsCosmetology = gallery([co1, co2, co3, co4], "School Of Design");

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
