"""Seed script to populate sample manifesto promises.

Aligns with supabase/setup_and_seed.sql schema and data.
"""
import asyncio
from app.db.session import AsyncSessionLocal
from app.db import models


async def seed():
    async with AsyncSessionLocal() as db:
        # Create categories (from setup_and_seed.sql)
        categories = [
            ("cat_01_flagship", "Indira Guarantee & Dream Projects", "Major flagship guarantees and dream projects of the UDF"),
            ("cat_02_social", "Social Security & Welfare", "Pensions, poverty eradication, and welfare schemes for marginalized groups"),
            ("cat_03_health", "Healthcare", "Public health, hospitals, insurance, and medical education"),
            ("cat_04_education", "Education", "Higher education, public education reforms, and student welfare"),
            ("cat_05_industry", "Industry, IT & Startups", "MSMEs, IT parks, AI initiatives, and startup ecosystem"),
        ]
        
        for cat_id, name, desc in categories:
            cat = models.Category(id=cat_id, name=name, description=desc)
            db.add(cat)
        
        await db.flush()
        
        # Create sample promises (from setup_and_seed.sql)
        promises = [
            ("prm_001", "Free Bus Travel for Women", "Provide free travel for women in KSRTC buses.", "cat_01_flagship", "pending", 0, True, "high"),
            ("prm_002", "Allowance for College Girls", "Provide Rs 1,000 monthly financial assistance to female college students.", "cat_01_flagship", "pending", 0, True, "high"),
            ("prm_003", "Welfare Pension Hike", "Increase all welfare pensions to Rs 3,000.", "cat_01_flagship", "pending", 0, True, "high"),
            ("prm_004", "Oommen Chandy Health Insurance", "Provide free health insurance coverage up to Rs 25,00,000 for all families.", "cat_01_flagship", "pending", 0, True, "high"),
            ("prm_005", "Interest-Free Business Loan for Youth", "Provide Rs 5,00,000 interest-free loans for youth to start businesses.", "cat_01_flagship", "pending", 0, True, "high"),
            ("prm_008", "Pension as a Right", "Enact legislation to make social security pension a statutory right.", "cat_02_social", "pending", 0, False, "high"),
            ("prm_011", "Indira Canteens", "Establish Indira Canteens to provide subsidized meals and ensure a hunger-free Kerala.", "cat_02_social", "pending", 0, True, "high"),
            ("prm_017", "Free Dialysis for BPL", "Make dialysis completely free for BPL patients in government hospitals.", "cat_03_health", "pending", 0, True, "high"),
            ("prm_020", "Zero Medicine Shortage", "Take strict measures to ensure no patient suffers due to lack of medicines in govt hospitals.", "cat_03_health", "pending", 0, True, "high"),
            ("prm_022", "She Hospitals", "Establish dedicated 'She Hospitals' for women and children's healthcare.", "cat_03_health", "pending", 0, True, "high"),
            ("prm_031", "KAIR Institute", "Establish Kerala AI Research (KAIR) to leverage artificial intelligence technologies.", "cat_04_education", "pending", 0, True, "high"),
            ("prm_033", "Sidharthan Anti-Ragging Act", "Enact the Sidharthan Anti-ragging & Student Welfare Act to ensure safe campuses.", "cat_04_education", "pending", 0, True, "high"),
            ("prm_037", "Rohit Vemula Act", "Implement the Rohit Vemula Act to prevent caste discrimination in educational institutions.", "cat_04_education", "pending", 0, True, "high"),
            ("prm_038", "Kerala Institute of Technology", "Establish KIT on par with IIT standards.", "cat_04_education", "pending", 0, True, "high"),
            ("prm_043", "100 Crore MSMEs", "Support the creation of 10,000 MSMEs with over 100 crore annual revenue.", "cat_05_industry", "pending", 0, True, "high"),
            ("prm_046", "AI Data Center", "Establish a world-class AI Data Center in Kerala.", "cat_05_industry", "pending", 0, True, "high"),
            ("prm_133", "AI Department", "Establish a dedicated Artificial Intelligence Department in the state government.", "cat_05_industry", "pending", 0, True, "high"),
        ]
        
        for p_id, title, desc, cat_id, status, progress, featured, priority in promises:
            p = models.Promise(
                id=p_id,
                title=title,
                description=desc,
                categoryId=cat_id,
                status=status,
                progress=progress,
                featured=featured,
                priority=priority
            )
            db.add(p)
        
        await db.commit()
        print("✓ Seeded 5 categories and 17 sample promises (aligned with Supabase schema)")


if __name__ == "__main__":
    asyncio.run(seed())
