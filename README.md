# InSight | Full-Stack Analytics Dashboard

**InSight** is a professional-grade business intelligence dashboard designed to visualize complex datasets with precision. Built using a modern MERN-like stack (TypeScript, React, Node.js, and MongoDB), it transforms over 1,000 raw data points into interactive, actionable insights.



## 🚀 Live Demo
**[dashboard.yeshwanth.online](https://dashboard.yeshwanth.online)**

---

## ✨ Key Features

* **Interactive Visualizations**: Real-time Bar, Polar Area, and Doughnut charts powered by Chart.js.
* **Multi-Dimensional Filtering**: Advanced sidebar to filter by Year, Topic, Sector, Region, PEST, Source, and Country.
* **Data Consistency Layer**: A custom "adapter" implementation to handle schema mismatches between raw JSON sources and MongoDB collections.
* **Type-Safe Development**: Full-stack TypeScript integration with Zod validation for robust API interactions.
* **Responsive UI**: Mobile-first design using Tailwind CSS and Shadcn UI components.

---

## 🛠 Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React (Vite), TypeScript, TanStack Query, Chart.js, Tailwind CSS |
| **Backend** | Node.js, Express.js, Mongoose |
| **Database** | MongoDB Atlas |
| **Schema/Types** | Zod, TypeScript |

---

## 🏗 Architectural Highlights

### The "Bilingual" Data Mapper
One of the core challenges of this project was integrating a legacy JSON dataset where the primary category was labeled `topic`, while the production MongoDB collection utilized `topics` (plural). 

To maintain database integrity without performing expensive migrations, I implemented a **Translation Layer** in the `MongoStorage` class. This layer:
1.  Maps frontend "singular" requests to "plural" MongoDB queries.
2.  Normalizes outgoing database results back to the frontend's expected format.



### Optimized Filtering
The dashboard utilizes MongoDB's `.distinct()` aggregation to populate filter options dynamically, ensuring that the UI only shows values that actually exist in the current dataset.

---

## 🚦 Getting Started

### Installation

1.  **Clone the Repo**:
    ```bash
    git clone [https://github.com/Yeshwanth-kr/analytics-dashboard.git](https://github.com/Yeshwanth-kr/analytics-dashboard.git)
    cd analytics-dashboard
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Setup Environment Variables**:
    Create a `.env` file in the root:
    ```env
    MONGODB_URI=your_mongodb_atlas_connection_string
    ```

4.  **Run Development Server**:
    ```bash
    npm run dev
    ```

---

## 👨‍💻 About the Developer

**Yeshwanth Krishna** *Software Developer at NSRY, SVP*

I build scalable, type-safe full-stack applications. This project demonstrates my ability to handle complex data migrations, cloud database integration, and high-performance frontend state management.

* **Portfolio**: [yeshwanth.online](https://yeshwanth.online)
* **LinkedIn**: [linkedin.com/in/yeshwanth-kr](https://linkedin.com/in/yeshwanth-kr)
* **GitHub**: [@Yeshwanth-kr](https://github.com/Yeshwanth-kr)

---

## 📄 License
This project is licensed under the MIT License.
