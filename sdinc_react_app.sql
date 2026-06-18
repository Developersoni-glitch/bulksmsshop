-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3307
-- Generation Time: Jun 18, 2026 at 02:45 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `sdinc_react_app`
--

-- --------------------------------------------------------

--
-- Table structure for table `blogs`
--

CREATE TABLE `blogs` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `body` text NOT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `image` varchar(100) DEFAULT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_keyword` text NOT NULL,
  `meta_description` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `blogs`
--

INSERT INTO `blogs` (`id`, `title`, `body`, `slug`, `image`, `meta_title`, `meta_keyword`, `meta_description`, `created_at`, `updated_at`) VALUES
(1, '10 essential items for senior citizen which we need to carry', '<p style=\"line-height: 19px;\"></p><p></p><p></p><p></p><p style=\"line-height: 19px;\"></p><ol></ol><p></p><p style=\"text-align: justify; \">Well, senior citizens love to travel ,they love to experience more of life and hence there should be nothing restricting to do so.&nbsp;</p><p style=\"text-align: justify;\">Definitely there would not be problems if senior people ensures to carry these 10 essentials for they would make their travel a piece of cake.</p><p style=\"text-align: justify; \">Let’s see those,&nbsp;</p><p style=\"text-align: justify;\"><b>1.Essential medicines plus prescribed ones –</b></p><p style=\"text-align: justify;\">These are definitely needed , not only the ones prescribed by your doctors but some emergency medicines like paracetamol, digestive medicines ,painkillers , antacids, diuretics are very essential to be carried for a safe travel. One thing to be noted if you have diabetes make sure to carry glucose tablets.</p><p style=\"text-align: justify;\"><b>2. First Aid Kit&nbsp;</b></p><p style=\"text-align: justify;\">A handy and simple first aid kit is very much needed for senior people. A kit which includes some sterilized cotton, an antiseptic ,some band aids , a gauze and betadine is well enough for a peaceful travel. These are sometimes the life saviours.</p><p style=\"text-align: justify;\"><b>3.Essential toiletries &amp; important documents&nbsp;</b></p><p style=\"text-align: justify;\">Well having your own toiletries is very important, they make your journey super convenient. Carrying a soap, shampoo, hand wash ,adult diapers ,some napkins and a towel will do the job. </p><p style=\"text-align: justify;\">Most important thing is Carrying all the Essential documents. Do not Forget taking your identification documents, all the travel tickets and the associated documents like travel insurance documents.</p><p style=\"text-align: justify;\"><b>4. A pocket diary and a GPS tracker –</b></p><p style=\"text-align: justify;\">These two may sound vague but these are extremely helpful. You can write down the contact details in the pocket diary so even of you land in an emergency, the pocket diary will serve the purpose and the GPS tracker will help to locate you.&nbsp;</p><p style=\"text-align: justify;\"><b>5. Reading aids –</b></p><p style=\"text-align: justify;\">These reading glasses will help you to read clearly and independently.</p><p style=\"text-align: justify;\"><b>6. Chargers and Power bank</b></p><p style=\"text-align: justify;\">Smart phone batteries die out sooner than keypad dial phones. In order to prevent this ,in order to prevent your phone from getting switched off all of a sudden , ensure to take good amount of power backup with a power bank and ensure to keep your phones charged with the help of the chargers.</p><p style=\"text-align: justify;\"><b>7.A neck pillow &amp; a foldable walking stick</b></p><p style=\"text-align: justify;\">These are the two things Which makes your journey a comfortable one .Sleeping while flying is made easier and walking on rough terrains will be simpler too.</p><p style=\"text-align: justify;\"><b>8. Water Bottles and Snacks&nbsp;</b></p><p style=\"text-align: justify;\">Senior citizens tend to become dehydrated , this is why it is very necessary to keep them hydrated , therefore ensure to take good amount of water ,hydration tables ,ORS. Carrying some light snacks to satiate your hunger will be very helpful during hypoglycaemia or hypotension.</p><p style=\"text-align: justify;\"><b>9. Comfortable walking shoes</b></p><p style=\"text-align: justify;\">Walking shoes are useful, very useful for senior citizens because they will help them to walk at their ease. Additionally, carrying some knee caps and painkiller sprays will aid in the times of need.</p><p style=\"text-align: justify;\"><b>10. Oxygen canisters</b></p><p style=\"text-align: justify;\">A life saving product for senior citizens , becomes very useful for those senior people travelling to high altitudes. Having an oxygen canister handy will help overcome several issues like that of asphyxiation, anorexia or hypoxia.</p><p style=\"text-align: justify;\">Well that’s all, all these items listed above will certainly ensure a safe and comfortable journey for our lovable senior citizens.</p>', '10-essential-items-for-senior-citizen-which-we-need-to-carry', '1718970503_australia.jpg', '10 essential items for senior citizen which we need to carry', 'senior citizen', 'Find out the 10 things that are absolutely necessary for any senior citizen to have with them, when they are traveling for convenience, safety, & peace of mind.', '2024-06-21 05:45:24', '2024-08-31 08:17:42'),
(3, 'Best tourist places in India for senior citizens to visit', '<p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; text-align: justify; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">Do you love to travel? If you are a traveler and love to explore new places then age is not a barrier. There is no limited time to fulfill your dreams when you have completed all your responsibilities,&nbsp; it is the time to make your soul free from every responsibility and lead your life like a bird. India is one country where you can get all the cultures at a time. There are many&nbsp;</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><a href=\"https://www.blissageholidays.com/tourlisting\" target=\"_blank\" style=\"margin: 0px; padding: 0px; color: rgb(62, 158, 8); transition-duration: 300ms; transition-timing-function: linear; transition-property: all; cursor: pointer; border: none;\">tour packages of senior citizens</a><span style=\"margin: 0px; padding: 0px; border: none;\">.&nbsp;</span></span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">&nbsp;So this blog will guide you to touch the beauty of nature in your golden age.</span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><br style=\"margin: 0px; padding: 0px; border: none;\"></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none;\"><span style=\"margin: 0px; padding: 0px; font-weight: bolder;\">Varanasi&nbsp;</span></span><br style=\"margin: 0px; padding: 0px; border: none;\"></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.38; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><span style=\"margin: 0px; padding: 0px; border: none; display: inline-block; overflow: hidden; width: 624px; height: 375px;\"><img src=\"https://lh7-rt.googleusercontent.com/docsz/AD_4nXdtMg5X8InuoATDjoSqIGHmWw9ZleLHgG50qSMT668zKx6QZyU4G7oyPsE2KNsyPgVGbNbGDoyGq8GS37p1oSEIUIfYB8zzM_vWdOOc2xFruXlVao4FM8YDVkL662EEnJ6TFtVS3nIYmSj95jX--naZXegr?key=IvH9XR4sE1ClHwm9__iOPA\" width=\"624\" height=\"375\" class=\"\" style=\"margin: 0px; padding: 0px; border-width: initial; border-style: none; display: inline-block; max-width: 100%; height: auto; width: 624px; float: none;\"></span></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; text-align: justify; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><a href=\"https://en.wikipedia.org/wiki/Varanasi\" target=\"_blank\" style=\"margin: 0px; padding: 0px; color: rgb(62, 158, 8); transition-duration: 300ms; transition-timing-function: linear; transition-property: all; cursor: pointer; border: none;\">Varanasi</a>, the spiritual capital of the country, has a very rich and unique experience in terms of tradition. The calm Ganga Aarti and the ancient ghats give a chance to relax which is suitable for elderly people. It proves very satisfying to have comfortable accommodations when selecting&nbsp;</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">tour packages of senior citizens</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">&nbsp;in Varanasi and temple visits.&nbsp;</span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><br style=\"margin: 0px; padding: 0px; border: none;\"></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none;\"><span style=\"margin: 0px; padding: 0px; font-weight: bolder;\">Kerala Backwaters</span>&nbsp;</span><br style=\"margin: 0px; padding: 0px; border: none;\"></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.38; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><span style=\"margin: 0px; padding: 0px; border: none; display: inline-block; overflow: hidden; width: 624px; height: 375px;\"><img src=\"https://lh7-rt.googleusercontent.com/docsz/AD_4nXcpDmUSyF7bPmtbbEwf7fh761ICM5te05o9d3kejYcACDkQthhlIP15WTUtoGMWXvVGtX08afUkuvjwW-IaHrmi_EVbTF4fsog9mqM7yVyoeOl6jrKHPiOCALFjCrkJkeipQSBwUPMb1iKoCyzn8eUokgay?key=IvH9XR4sE1ClHwm9__iOPA\" width=\"624\" height=\"375\" style=\"margin: 0px; padding: 0px; border-width: initial; border-style: none; display: inline-block; max-width: 100%; height: auto;\"></span></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; text-align: justify; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">Kerala is often called&nbsp;</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">“<b>God’s Own Country</b>”</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">&nbsp;and it is right for those individuals who want to have a quiet and peaceful stay. The backwaters with their calm waters, the beaches, and the tree cover all help in providing a relaxing feel. There are also affordable&nbsp;&nbsp;</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">tour packages of senior citizens</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">&nbsp;</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">that can be found in Kerala, where senior citizens can engage in a relaxed houseboat ride, or even go for a spa treatment that is an Ayurveda one.&nbsp;</span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><br style=\"margin: 0px; padding: 0px; border: none;\"></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none;\"><span style=\"margin: 0px; padding: 0px; font-weight: bolder;\">Rishikesh and Haridwar&nbsp;</span></span><br style=\"margin: 0px; padding: 0px; border: none;\"></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.38; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><span style=\"margin: 0px; padding: 0px; border: none; display: inline-block; overflow: hidden; width: 624px; height: 375px;\"><img src=\"https://lh7-rt.googleusercontent.com/docsz/AD_4nXdsnGQrYza8Xq8jthnShv8d-gN0MDwt9nRN4p9866XxF2Aiy7kAug5YjW1YajcHEk1A6zCr7vWQla6MN6wa43Ze9RZj-e_Y96IAEmutCEJZystekQzg-Ft2UBfYGqTIKIfcdadvz1_9NHpaAgoyZKGoKg98?key=IvH9XR4sE1ClHwm9__iOPA\" width=\"624\" height=\"375\" style=\"margin: 0px; padding: 0px; border-width: initial; border-style: none; display: inline-block; max-width: 100%; height: auto;\"></span></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; text-align: justify; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">Rishikesh is a holy land along the banks of the holy river Ganga and Haridwar is also a holy city known for its scenic beauty. There are famous ashrams, yoga flourishing centers, and the sacred river of India, the Ganga for senior citizens. Far from being a problem, senior citizens’ tour packages in these cities include gentle activities and easily available religious services for peace. This is the best&nbsp;</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">tour package of senior citizens.</span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><br style=\"margin: 0px; padding: 0px; border: none;\"></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none;\"><span style=\"margin: 0px; padding: 0px; font-weight: bolder;\">Jaipur and Udaipur&nbsp;</span></span><br style=\"margin: 0px; padding: 0px; border: none;\"></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.38; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><span style=\"margin: 0px; padding: 0px; border: none; display: inline-block; overflow: hidden; width: 624px; height: 375px;\"><img src=\"https://lh7-rt.googleusercontent.com/docsz/AD_4nXe4Q0ks59Ob1LLDsj5pX1BJW369ktl784_D6EpqKhygLH2wwYvlKS5wKm-_MARaK84SBfTKPTKoqPDR9HKC5m9eFrYZI-llI0o-V1l5whoESj-5LqCLWWAQoRN4XlXfJit0P9jaLC_LLG7li-Rqj7Q6_fA?key=IvH9XR4sE1ClHwm9__iOPA\" width=\"624\" height=\"375\" style=\"margin: 0px; padding: 0px; border-width: initial; border-style: none; display: inline-block; max-width: 100%; height: auto;\"></span></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; text-align: justify; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">Jaipur and Udaipur are two royal cities famous for their palaces and their history. Many tourists come to witness the Royal beauty here and places like Amber Fort, and City Palace do reflect the royal charm. That is why the&nbsp;</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">tour packages of senior citizens</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">&nbsp;</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">touch such interesting sights of India as Agra, which allows senior citizens to travel to enjoy comfortable leisure and cultural tourism.&nbsp;</span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><br style=\"margin: 0px; padding: 0px; border: none;\"></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none;\"><span style=\"margin: 0px; padding: 0px; font-weight: bolder;\">Meghalaya</span>&nbsp;</span><br style=\"margin: 0px; padding: 0px; border: none;\"></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.38; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><span style=\"margin: 0px; padding: 0px; border: none; display: inline-block; overflow: hidden; width: 624px; height: 375px;\"><img src=\"https://lh7-rt.googleusercontent.com/docsz/AD_4nXc3pjEcusooNgAZfuWyvQQ6BeBuO0Qw_CnTjbSNBUYhWePu4sSgBMNfZ8Un6hjNF8O8jpSIUrKOa8UZIt2mcq9Kg4MpoFAoVFFBQP8-gnH05Xhk9NxoXllk4VYHrU7u9ajPK4MYo7BQ-V0tor8xqCe-XOiq?key=IvH9XR4sE1ClHwm9__iOPA\" width=\"624\" height=\"375\" style=\"margin: 0px; padding: 0px; border-width: initial; border-style: none; display: inline-block; max-width: 100%; height: auto;\"></span></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; text-align: justify; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">Meghalaya aptly translates to the&nbsp;</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">‘Abode of clouds’,</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">&nbsp;which is serene with rolling hills and sparkling waterfalls. It is an ideal place for elderly people to find some peace in their natural habitat. This state is a great&nbsp;</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><a href=\"https://www.blissageholidays.com/tourlisting\" target=\"_blank\" style=\"margin: 0px; padding: 0px; color: rgb(62, 158, 8); transition-duration: 300ms; transition-timing-function: linear; transition-property: all; cursor: pointer; border: none;\">tour package of senior citizens</a><span style=\"margin: 0px; padding: 0px; border: none;\">&nbsp;</span></span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">as it contains scenic drives and easy treks in Meghalaya which can be quite a delightful vacation.&nbsp;</span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><br style=\"margin: 0px; padding: 0px; border: none;\"></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none;\"><span style=\"margin: 0px; padding: 0px; font-weight: bolder;\">Andhra Pradesh</span>&nbsp;</span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.38; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><span style=\"margin: 0px; padding: 0px; border: none; display: inline-block; overflow: hidden; width: 624px; height: 375px;\"><img src=\"https://lh7-rt.googleusercontent.com/docsz/AD_4nXeVXt1DHQbbt5lU-OxpYIePyfQBS0Lghtozk9_kSJjXKjdm7L9ofrzgVWcsNe6SWPHGodiHvCBRo_-0m2ofaNp6vnKo9GfZsbqz9wpxgsEMMn8Wtt9bL6woiMj6MYAVpGGSFYcite53LAaMbnNjSW6T4UNf?key=IvH9XR4sE1ClHwm9__iOPA\" width=\"624\" height=\"375\" style=\"margin: 0px; padding: 0px; border-width: initial; border-style: none; display: inline-block; max-width: 100%; height: auto;\"></span></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; text-align: justify; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">Andhra Pradesh is a proper amalgamation of the country’s culture and natural resources. From the historic temples of Tirupati to the natural rapture of the beautiful beaches of Visakhapatnam, there is always more to discover. Andhra Pradesh senior citizen tour packages therefore entail comfortable travel with senior citizens being provided with a guide on the recommended tour to take. Now set your comfortable with&nbsp;&nbsp;</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">tour packages of senior citizens.</span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><br style=\"margin: 0px; padding: 0px; border: none;\"></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none;\"><span style=\"margin: 0px; padding: 0px; font-weight: bolder;\">Ooty</span>&nbsp;</span><br style=\"margin: 0px; padding: 0px; border: none;\"></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.38; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><span style=\"margin: 0px; padding: 0px; border: none; display: inline-block; overflow: hidden; width: 624px; height: 375px;\"><img src=\"https://lh7-rt.googleusercontent.com/docsz/AD_4nXemLs_nYpRDQVs-11MTFo600M0IznQGUyNPV87rIohidZ67NgRMiAtgIOXqSsMtIC28ocI5HO8YDAsO-kRDVjpYznAxnwjpgc9TSqSLmrsYejgpz9ri7ArqPgDdnESOpfk41hGRR9isbUx8NFHmIb7ooLs6?key=IvH9XR4sE1ClHwm9__iOPA\" width=\"624\" height=\"375\" style=\"margin: 0px; padding: 0px; border-width: initial; border-style: none; display: inline-block; max-width: 100%; height: auto;\"></span></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; text-align: justify; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">Senior citizens preferred the destination as a hill station Ooty, known as the Queen of Hill Stations. Due to the availability of botanical gardens, tea estates, and walking paths, it is an ideal place for relaxation. The packages that are available for seniors visiting Ooty also include comfortable accommodations and slow touring, which are suitable for travelers. So enjoy the best&nbsp;</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">tour packages of senior citizens.</span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><br style=\"margin: 0px; padding: 0px; border: none;\"></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none;\"><span style=\"margin: 0px; padding: 0px; font-weight: bolder;\">Coorg</span>&nbsp;</span><br style=\"margin: 0px; padding: 0px; border: none;\"></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.38; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><span style=\"margin: 0px; padding: 0px; border: none; display: inline-block; overflow: hidden; width: 624px; height: 375px;\"><img src=\"https://lh7-rt.googleusercontent.com/docsz/AD_4nXfBe5cOUMjM-E7yvl5rhJZGVEe2_yjLOjldDpLVw-ftJ7VsL0mZZ8CSi5w6BMmtGm9zFVnj3sc-BWvPbgOtDUUtMKVPB0iLV_LWx9SL-o9aM1veer5IvyvrZv3LdJHjsSzS2LQyWNSqglaa4YSp8d9hbaU?key=IvH9XR4sE1ClHwm9__iOPA\" width=\"624\" height=\"375\" style=\"margin: 0px; padding: 0px; border-width: initial; border-style: none; display: inline-block; max-width: 100%; height: auto;\"></span></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; text-align: justify; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">Coorg is famous for its coffee plantation and excellent environmental conditions for the people, especially senior citizen homes. The place appears to be so quiet coupled with the good weather thus can be ideal for that sort of activity. Coorg tour packages which are especially meant for senior citizens often involve light walking, more leisure, and comfortable and relaxed accommodation.&nbsp;</span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><br style=\"margin: 0px; padding: 0px; border: none;\"></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none;\"><span style=\"margin: 0px; padding: 0px; font-weight: bolder;\">Agra</span>&nbsp;</span><br style=\"margin: 0px; padding: 0px; border: none;\"></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.38; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><span style=\"margin: 0px; padding: 0px; border: none; display: inline-block; overflow: hidden; width: 624px; height: 375px;\"><img src=\"https://lh7-rt.googleusercontent.com/docsz/AD_4nXfFsJEU36NzjXlUsd2oI2gEaipzp0lUpEonUs6JKDBbKGZhFh2NzwzuE4Mpst647ZeBi5RxTF4Qq_DAG3GpOUI18QWm73xGVUFJxBzYvCxfVb6SLc7tWVsR0Jlr12hKD3u3Zs1rvxDlRN7E1nWZ0K8ZHsRa?key=IvH9XR4sE1ClHwm9__iOPA\" width=\"624\" height=\"375\" style=\"margin: 0px; padding: 0px; border-width: initial; border-style: none; display: inline-block; max-width: 100%; height: auto;\"></span></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; text-align: justify; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">For those who are into the historical sites, then Agra, well known for the Taj Mahal, is a place not to be missed. Tourists especially the elderly may plan a guided tour because Muslim architecture is more impressive to go into details. Many tours and travel companies offer specially designed&nbsp;</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><a href=\"https://www.blissageholidays.com/tourlisting\" target=\"_blank\" style=\"margin: 0px; padding: 0px; color: rgb(62, 158, 8); transition-duration: 300ms; transition-timing-function: linear; transition-property: all; cursor: pointer; border: none;\">tour packages of senior citizens</a></span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">&nbsp;that also include comfortable transport and accommodation for visiting the Taj Mahal and Agra Fort.&nbsp;</span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><br style=\"margin: 0px; padding: 0px; border: none;\"></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none;\"><span style=\"margin: 0px; padding: 0px; font-weight: bolder;\">Gujarat</span>&nbsp;</span><br style=\"margin: 0px; padding: 0px; border: none;\"></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.38; font-family: Rubik, sans-serif; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><span style=\"margin: 0px; padding: 0px; border: none; display: inline-block; overflow: hidden; width: 624px; height: 375px;\"><img src=\"https://lh7-rt.googleusercontent.com/docsz/AD_4nXehqJQSy4NNs1hQAs4ZnRQVhyCDTtduVWrOn_Ess_MBopJTT-VWHkMcgZKESHm9GZJB9Z5Mg4bmfma88hJnGqCCiWkqgt0vTbi5aSuWwVqrl4cjAGODuTX_ItR6Ew9eTeGU1YJgfi9t_zsCP__39An50Be_?key=IvH9XR4sE1ClHwm9__iOPA\" width=\"624\" height=\"375\" style=\"margin: 0px; padding: 0px; border-width: initial; border-style: none; display: inline-block; max-width: 100%; height: auto;\"></span></span></p><p style=\"margin-right: 0px; margin-bottom: 20px; margin-left: 0px; padding: 0px; position: relative; line-height: 1.65em; font-family: Rubik, sans-serif; border: none;\"><span id=\"docs-internal-guid-f836856b-7fff-e08b-eb23-ad5b216f1820\" style=\"margin: 0px; padding: 0px; border: none;\"></span></p><p dir=\"ltr\" style=\"margin: 0pt 0px; padding: 0px; position: relative; line-height: 1.8; font-family: Rubik, sans-serif; text-align: justify; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">A visit to the Rann of Kutch, the ritual of the cities such as Ahmedabad, and all the splendid glorious heritage sites make a visit to the state worth it. One can travel and explore natural as well as Cultural sites in the state during his or her later years in life.</span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><span style=\"margin: 0px; padding: 0px; border: none;\">&nbsp;</span><a href=\"https://www.blissageholidays.com/dekho-gujarat\" target=\"_blank\" style=\"margin: 0px; padding: 0px; color: rgb(62, 158, 8); transition-duration: 300ms; transition-timing-function: linear; transition-property: all; cursor: pointer; border: none;\"><span style=\"margin: 0px; padding: 0px; border: none;\">Gujarat&nbsp;</span></a></span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\"><a href=\"https://www.blissageholidays.com/dekho-gujarat\" target=\"_blank\" style=\"margin: 0px; padding: 0px; color: rgb(62, 158, 8); transition-duration: 300ms; transition-timing-function: linear; transition-property: all; cursor: pointer; border: none;\">tour packages of senior citizens</a></span><span style=\"margin: 0px; padding: 0px; border: none; font-variant-numeric: normal; font-variant-east-asian: normal; font-variant-alternates: normal; font-variant-position: normal; vertical-align: baseline;\">&nbsp;are designed specifically for the comfort of the senior citizens with no rough edges in the journey.</span></p>', 'best-tourist-places-in-india-for-senior-citizens-to-visit', '1723443413_Varanasi -min.png', 'Best tourist places in India for senior citizens to visit', 'tour packages of senior citizens', 'On blissageholiday you will find senior citizen packages tour which we have prepared keeping in mind the needs of senior citizens.', '2024-08-12 06:16:53', '2024-08-31 08:28:45'),
(4, '12 Jyotirlingas of Lord Shiva', '<blockquote class=\"blockquote\"><p><font face=\"Tahoma\">Lord Shiva, the biggest Hindu goddess, is worshipped at 12 self-manifested Jyotirlingas throughout India, each with deep spiritual significance.</font></p><p><span style=\"font-family: Tahoma;\">﻿</span><b><span style=\"font-family: Tahoma;\">What is Jyotirlinga?</span></b></p></blockquote><p><font face=\"Tahoma\"><b>-</b> A Jyotirlinga is a sacred representation of Lord Shiva that is thought to be the self-manifested (Swayambhu)&nbsp;</font><span style=\"font-family: Tahoma;\">form of his divine energy. The term \"Jyotirlinga\" originates from Sanskrit. According to Hindu mythology, there</span><span style=\"font-family: Tahoma;\">&nbsp;are 12 Jyotirlingas spread across India, each of which is thought</span><span style=\"font-family: Tahoma;\">&nbsp;to be a powerful and spiritually charged location where Lord Shiva manifested himself through divine light.</span></p><p><b><span style=\"font-family: Tahoma;\">1. Somnath Jyotirlinga (Gujarat)-&nbsp;</span></b><br><br><span style=\"font-family: Tahoma;\">Somnath, which means \"The Protector of the Moon,\" is considered the first of the twelve Jyotirlingas. It is situated in Prabhas Patan, Gujarat. The temple has been destroyed and rebuilt several times, representing resilience and faith.</span><br><br><b><span style=\"font-family: Tahoma;\">2. Mallikarjuna Jyotirlinga (Andhra Pradesh)-</span></b><br><br><span style=\"font-family: Tahoma;\">This Jyotirlinga, located on Srisailam hill, represents both Shiva and Shakti. Devotees believe that visiting this temple will result in liberation from all sins. It is also a Shakti Peetha.</span><br><br><b><span style=\"font-family: Tahoma;\">3. Mahakaleshwar Jyotirlinga (Madhya Pradesh)-</span><br></b><br><span style=\"font-family: Tahoma;\">Mahakaleshwar, located in Ujjain, is unique in that it is a self-manifested lingam. The only Jyotirlinga facing south represents Lord Shiva, the God of Time (Mahakal).</span></p><p><b><span style=\"font-family: Tahoma;\">4. Omkareshwar Jyotirlinga (Madhya Pradesh)-</span></b><br><br><span style=\"font-family: Tahoma;\">This temple, located on Mandhata Island in the Narmada River, is known as the \"Lord of Om\". The island itself is shaped like the sacred Hindu symbol \'Om\'.</span></p><p><b><span style=\"font-family: Tahoma;\">5. Kedarnath Jyotirlinga (Uttarakhand)-</span><br></b><br><span style=\"font-family: Tahoma;\">Kedarnath, located in the Himalayas, is one of the most difficult Jyotirlingas to get to. It\'s also part of the Chota Char Dham Yatra. Due to harsh weather conditions, the temple is only open for six months.</span><br><br><b><span style=\"font-family: Tahoma;\">6. Bhimashankar Jyotirlinga (Maharashtra)-</span></b><br><br><span style=\"font-family: Tahoma;\">This temple in the Sahyadri hills is associated with the legend of Shiva slaying the demon Bhima. It is also a large wildlife sanctuary.</span><br><br><b><span style=\"font-family: Tahoma;\">7. Kashi Vishwanath Jyotirlinga (Uttar Pradesh)-</span></b><br><br><span style=\"font-family: Tahoma;\">Kashi Vishwanath, located in the holy city of Varanasi, is one of Shiva\'s most revered temples. It is believed that visiting here provides liberation (moksha) from the cycle of birth and death.</span></p><p><b><span style=\"font-family: Tahoma;\">8. Trimbakeshwar Jyotirlinga (Maharashtra)-</span></b><br><br><span style=\"font-family: Tahoma;\">This temple is located near Nashik and is where the holy Godavari River originates. The lingam here is unique in that it has three faces, representing Brahma, Vishnu, and Mahesha (Shiva).</span><br><br><b><span style=\"font-family: Tahoma;\">9. Vaidyanath Jyotirlinga (Jharkhand)-</span></b><br><br><span style=\"font-family: Tahoma;\">This temple, also known as Baidyanath Dham, is where Ravana is said to have worshipped Shiva to gain immense power. Devotees believe that praying here cures all ailments.</span><br><br><b><span style=\"font-family: Tahoma;\">10. Nageshwar Jyotirlinga (Gujarat)-</span><br></b><br><span style=\"font-family: Tahoma;\">Nageshwar, located near Dwarka, translates as \"The Lord of Serpents\". It is believed that worshipping here shields devotees from poison and evil forces.</span></p><p><b><span style=\"font-family: Tahoma;\">11. Rameshwaram Jyotirlinga (Tamil Nadu)-</span></b><br><br><span style=\"font-family: Tahoma;\">This temple, located on Rameshwaram Island, is closely associated with Lord Rama. Before crossing to Lanka, Rama is said to have worshipped Shiva in this location to seek victory blessings.</span><br><br><b><span style=\"font-family: Tahoma;\">12. Grishneshwar Jyotirlinga (Maharashtra)-</span></b><br><br><span style=\"font-family: Tahoma;\">The smallest Jyotirlinga is located near the Ellora Caves. The temple is famous for its intricate carvings and is a popular pilgrimage destination for Shiva devotees.</span><br><br><b><span style=\"font-family: Tahoma;\">-&nbsp;</span></b><span style=\"font-family: Tahoma;\">The 12 Jyotirlingas are not just temples, but powerful spiritual centres that attract millions of devotees each year. Each has a unique story and significance, reflecting the various aspects of Lord Shiva. Devotees believe that visiting these holy shrines will bring them peace, prosperity, and divine grace.</span></p>', '12-jyotirlingas-of-lord-shiva', '1741590975_Add a heading (17).png', '12 Jyotirlingas of Lord Shiva', 'Lord Shiva, Jyotirlinga, Gujarat, Char Dham Yatra, group trips for seniors, travel packages for seniors, senior citizen tours, SeniorTravel', 'Lord Shiva, the biggest Hindu goddess, is worshipped at 12 self-manifested Jyotirlingas throughout India, each with deep spiritual significance.', '2025-03-10 07:16:15', '2025-03-10 08:15:18');

-- --------------------------------------------------------

--
-- Table structure for table `blog_categories`
--

CREATE TABLE `blog_categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `slug` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `blog_tag`
--

CREATE TABLE `blog_tag` (
  `blog_id` int(11) NOT NULL,
  `tag_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `blog_tag`
--

INSERT INTO `blog_tag` (`blog_id`, `tag_id`) VALUES
(4, 1),
(4, 1);

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cache`
--

INSERT INTO `cache` (`key`, `value`, `expiration`) VALUES
('bulk-sms-shop-cache-settings', 'a:33:{s:11:\"mail_mailer\";s:4:\"smtp\";s:9:\"mail_host\";s:14:\"smtp.gmail.com\";s:9:\"mail_port\";s:3:\"587\";s:13:\"mail_username\";s:20:\"ravi982134@gmail.com\";s:13:\"mail_password\";s:16:\"qhvazcyulqaiknpv\";s:15:\"mail_encryption\";s:3:\"tls\";s:17:\"mail_from_address\";s:20:\"ravi982134@gmail.com\";s:14:\"mail_from_name\";s:13:\"BULK SMS SHOP\";s:10:\"meta_title\";N;s:16:\"meta_description\";N;s:13:\"meta_keywords\";N;s:9:\"site_name\";s:13:\"BULK SMS SHOP\";s:13:\"contact_email\";s:19:\"info@bulksmsshop.in\";s:13:\"contact_phone\";s:14:\"+91-9810699052\";s:7:\"address\";s:72:\"A-19A , 3rd Flr, Mayapuri Industrial Area,\r\nPh - II, Delhi 110064, INDIA\";s:12:\"footer_about\";s:89:\"Everyday is a new day for us and we work really hard to satisfy our customers everywhere.\";s:14:\"copyright_text\";s:50:\"© 2026 G Tech Web Marketing. All Rights Reserved.\";s:12:\"facebook_url\";s:43:\"https://www.facebook.com/gtechwebmarketing/\";s:13:\"instagram_url\";s:43:\"https://www.instagram.com/gtechwebmarketing\";s:12:\"linkedin_url\";s:51:\"https://www.linkedin.com/company/gtechwebmarketing/\";s:11:\"twitter_url\";s:25:\"https://x.com/gtechweb123\";s:11:\"youtube_url\";s:42:\"https://www.youtube.com/@gtechwebmarketing\";s:4:\"logo\";s:53:\"settings/6Wy6XtIbVXO65TUDTxDawhv1YwQnVyVEnux99dMA.png\";s:7:\"favicon\";s:53:\"settings/u3IQUbcDQGem38y4RkJPf3GhrpRMEozQ9vgusx0L.png\";s:6:\"stamp1\";s:60:\"settings/stamps/YXjhW9R2RECzSzVXJyVQZLE7QoULclBeopW9pGxP.png\";s:6:\"stamp6\";s:60:\"settings/stamps/qSCEqhPSzo9indpIs4OzobUgzvxNoFpYXdDHY5WG.png\";s:6:\"stamp2\";s:60:\"settings/stamps/ahoavFSmrMw041Cb3yr4cvwJRhLaHsDQwQPSWffK.png\";s:6:\"stamp3\";s:60:\"settings/stamps/OjJ8U0qn1XosgSUwVdsdf2RYdwXdVK58Ag0wmTKw.png\";s:6:\"stamp4\";s:60:\"settings/stamps/arfAWnhz6j5qxxJf4n9xmmnowQJFiKCkIDTWlktw.png\";s:6:\"stamp5\";s:60:\"settings/stamps/wzZcZJfN4P1C4asgBD7A8InTfhqhTUM9PfrYlwWp.png\";s:12:\"razorpay_key\";s:23:\"rzp_test_SuOPCHwupVAzCH\";s:15:\"razorpay_secret\";s:24:\"Jnf1K3IbJQqpKN5ZbgUY1asa\";s:8:\"currency\";s:3:\"INR\";}', 2097139867);

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `contact_forms`
--

CREATE TABLE `contact_forms` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `mobile_no` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `designation` varchar(255) DEFAULT NULL,
  `company` varchar(255) DEFAULT NULL,
  `product_interest` varchar(255) DEFAULT NULL,
  `subject` text DEFAULT NULL,
  `message` longtext DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `contact_forms`
--

INSERT INTO `contact_forms` (`id`, `name`, `mobile_no`, `email`, `designation`, `company`, `product_interest`, `subject`, `message`, `created_at`, `updated_at`) VALUES
(1, 'Ravi kumar', '9821345742', 'ravi@gmail.com', NULL, NULL, NULL, 'subject', 'message', '2026-06-10 23:45:11', '2026-06-10 23:45:11'),
(2, 'Ravi kumar', '9821345742', 'ravi@gmail.com', NULL, NULL, NULL, 'subject', 'subject', '2026-06-10 23:48:50', '2026-06-10 23:48:50'),
(3, 'Ravi kumar', '9821345742', 'ravi982134@gmail.com', NULL, NULL, NULL, 'new subject', 'new subject', '2026-06-11 01:52:33', '2026-06-11 01:52:33'),
(4, 'Ravi kumar', '9821345742', 'ravi982134@gmail.com', NULL, NULL, NULL, 'new subject', 'new subject', '2026-06-11 01:52:51', '2026-06-11 01:52:51'),
(5, 'karan', '9821345742', 'karan@gmail.com', NULL, NULL, NULL, 'jarab', 'sfs', '2026-06-11 01:54:35', '2026-06-11 01:54:35'),
(6, 'Ravi kumar', '9821345742', 'ravi@gmail.com', NULL, NULL, NULL, 'subject', 'subject', '2026-06-11 01:55:43', '2026-06-11 01:55:43'),
(7, 'karan', '9821345742', 'karan@gmail.com', NULL, NULL, NULL, 'test', 'test', '2026-06-11 01:57:07', '2026-06-11 01:57:07'),
(8, 'karan', '9821345742', 'karan@gmail.com', NULL, NULL, NULL, 'test', 'test', '2026-06-11 01:57:11', '2026-06-11 01:57:11'),
(9, 'karan', '9821345742', 'karan@gmail.com', NULL, NULL, NULL, 'test', 'test', '2026-06-11 01:58:38', '2026-06-11 01:58:38'),
(10, 'karan', '9821345742', 'karan@gmail.com', NULL, NULL, NULL, 'test', 'test', '2026-06-11 01:58:42', '2026-06-11 01:58:42'),
(11, 'karan', '982134574', 'karan@gmail.com', NULL, NULL, NULL, 'test', 'test', '2026-06-11 02:00:51', '2026-06-11 02:00:51'),
(12, 'karan', '9821345742', 'karan@gmail.com', NULL, NULL, NULL, 'test', 'test', '2026-06-11 02:02:03', '2026-06-11 02:02:03'),
(13, 'karan', '9821345742', 'karan@gmail.com', NULL, NULL, NULL, 'test', 'test', '2026-06-11 02:05:28', '2026-06-11 02:05:28'),
(14, 'Ravi kumar', '9821345742', 'ravi@gmail.com', 'devloper', 'abc', 'Toll Free Number', NULL, 'message', '2026-06-11 23:30:25', '2026-06-11 23:30:25'),
(15, 'ravi', '9821345742', 'ravi@gmail.com', 'devloper', 'sfs', 'Lead generation BFSI CPA / CPL', NULL, 'sfsf', '2026-06-17 04:22:31', '2026-06-17 04:22:31'),
(16, 'Ravi kumar', '9821345742', 'ravi982134@gmail.com', 'devloper', 'sfsf', 'Virtual Number', NULL, 'sfsf', '2026-06-17 05:16:14', '2026-06-17 05:16:14'),
(17, 'Ravi kumar', '9821345742', 'ravi982134@gmail.com', 'devloper', 'afd', 'Lead generation BFSI CPA / CPL', NULL, 'sfsf', '2026-06-17 05:19:39', '2026-06-17 05:19:39'),
(18, 'testing', '9821345742', 'ravi982134@gmail.com', 'devloper', 'sfsf', 'Lead generation BFSI CPA / CPL', NULL, 'sfsf', '2026-06-17 05:26:03', '2026-06-17 05:26:03'),
(19, 'testing2', '9821345742', 'ravi982134@gmail.com', 'devloper', 'sfsf', 'Lead generation BFSI CPA / CPL', NULL, 'sfsf', '2026-06-17 05:37:42', '2026-06-17 05:37:42');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(8, '0001_01_01_000000_create_users_table', 1),
(9, '0001_01_01_000001_create_cache_table', 1),
(10, '0001_01_01_000002_create_jobs_table', 1),
(18, '2026_06_05_082940_create_orders_table', 2),
(19, '2026_06_06_045749_create_contact_forms_table', 2),
(20, '2026_06_08_051938_update_users_table', 2),
(21, '2026_06_08_104104_create_otps_table', 3),
(22, '2026_06_11_112752_add_extra_fields_to_contact_forms_table', 4),
(23, '2026_06_14_191056_create_settings_table', 5),
(24, '2026_06_15_112226_create_page_seos_table', 6),
(26, '2026_06_18_163253_create_blog_categories_table', 7);

-- --------------------------------------------------------

--
-- Table structure for table `model_has_permissions`
--

CREATE TABLE `model_has_permissions` (
  `permission_id` bigint(20) UNSIGNED NOT NULL,
  `model_type` varchar(255) NOT NULL,
  `model_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `model_has_roles`
--

CREATE TABLE `model_has_roles` (
  `role_id` bigint(20) UNSIGNED NOT NULL,
  `model_type` varchar(255) NOT NULL,
  `model_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `model_has_roles`
--

INSERT INTO `model_has_roles` (`role_id`, `model_type`, `model_id`) VALUES
(1, 'App\\Models\\User', 1),
(2, 'App\\Models\\User', 4),
(3, 'App\\Models\\User', 2),
(4, 'App\\Models\\User', 3),
(1, 'App\\Models\\User', 1),
(2, 'App\\Models\\User', 4),
(3, 'App\\Models\\User', 2),
(4, 'App\\Models\\User', 3);

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `order_number` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `plan_name` varchar(255) DEFAULT NULL,
  `amount` decimal(10,2) DEFAULT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'pending',
  `razorpay_payment_id` varchar(255) DEFAULT NULL,
  `failure_code` varchar(255) DEFAULT NULL,
  `failure_reason` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `order_number`, `user_id`, `plan_name`, `amount`, `status`, `razorpay_payment_id`, `failure_code`, `failure_reason`, `created_at`, `updated_at`) VALUES
(3, 'ORD-20260608-6A266B60AC66F', 4, '10,000 SMS', 2124.00, 'paid', 'pay_Sz3APscO939RUV', NULL, NULL, '2026-06-08 01:42:32', '2026-06-08 01:42:32');

-- --------------------------------------------------------

--
-- Table structure for table `otps`
--

CREATE TABLE `otps` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `email` varchar(255) NOT NULL,
  `otp` varchar(255) NOT NULL,
  `expires_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `otps`
--

INSERT INTO `otps` (`id`, `email`, `otp`, `expires_at`, `created_at`, `updated_at`) VALUES
(5, 'pankaj@gmail.com', '196978', '2026-06-10 07:12:52', '2026-06-09 06:54:54', '2026-06-10 07:02:53'),
(6, 'parkash@gmail.com', '924680', '2026-06-10 22:45:25', '2026-06-09 07:06:37', '2026-06-10 22:35:25'),
(7, 'parkash@gmail.com', '754832', '2026-06-09 07:18:13', '2026-06-09 07:08:13', '2026-06-09 07:08:13'),
(12, 'karan2@gmail.com', '705427', '2026-06-10 07:02:28', '2026-06-10 06:52:29', '2026-06-10 06:52:29'),
(13, 'panakaj@gmail.com', '320909', '2026-06-10 07:09:51', '2026-06-10 06:57:17', '2026-06-10 06:59:51'),
(14, 'parksh@gmail.com', '709635', '2026-06-10 07:19:06', '2026-06-10 07:09:06', '2026-06-10 07:09:06'),
(15, 'chandan@gmail.com', '607208', '2026-06-10 22:50:42', '2026-06-10 22:38:29', '2026-06-10 22:40:42');

-- --------------------------------------------------------

--
-- Table structure for table `page_seos`
--

CREATE TABLE `page_seos` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `page_key` varchar(255) NOT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `meta_keywords` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `page_seos`
--

INSERT INTO `page_seos` (`id`, `page_key`, `meta_title`, `meta_description`, `meta_keywords`, `created_at`, `updated_at`) VALUES
(1, 'home', 'Bulk SMS Marketing in Delhi | Transactional SMS Provider in Delhi | OTP Service in Delhi', 'Best SMS service provider in India', NULL, '2026-06-15 05:59:21', '2026-06-15 06:52:31'),
(2, 'about-us', 'About Us - BULK SMS SHOP', 'About Us - BULK SMS SHOP', NULL, '2026-06-15 23:08:36', '2026-06-15 23:08:36'),
(3, 'blog', 'Blog - BULK SMS SHOP', 'Blog - BULK SMS SHOP', NULL, '2026-06-15 23:10:31', '2026-06-15 23:10:31'),
(4, 'contact-us', 'Contact Us - BULK SMS SHOP', 'Contact Us - BULK SMS SHOP', NULL, '2026-06-15 23:12:46', '2026-06-15 23:12:46'),
(5, 'promotional-sms', 'Promotional SMS - BULK SMS SHOP', 'Promotional SMS - BULK SMS SHOP', NULL, '2026-06-15 23:37:22', '2026-06-15 23:37:22'),
(6, 'transactional-sms', 'Transactional SMS - BULK SMS SHOP', 'Transactional SMS - BULK SMS SHOP', NULL, '2026-06-15 23:39:01', '2026-06-15 23:39:01'),
(7, 'pricing', 'Pricing - BULK SMS SHOP', 'Pricing - BULK SMS SHOP', NULL, '2026-06-15 23:40:02', '2026-06-15 23:40:02'),
(8, 'payment', 'Payment - BULK SMS SHOP', 'Payment - BULK SMS SHOP', NULL, '2026-06-15 23:41:01', '2026-06-15 23:41:01'),
(9, 'terms-conditions', 'Terms & Conditions', 'Terms & Conditions', NULL, '2026-06-15 23:42:22', '2026-06-15 23:42:22'),
(10, 'privacy-policy', 'Privacy Policy - BULK SMS SHOP', 'Privacy Policy - BULK SMS SHOP', NULL, '2026-06-16 20:03:58', '2026-06-16 20:03:58'),
(11, 'international-sms', 'International SMS - BULK SMS SHOP', 'International SMS - BULK SMS SHOP', NULL, '2026-06-16 20:05:11', '2026-06-16 20:05:11'),
(12, 'toll-free-number', 'Toll Free Number - BULK SMS SHOP', 'Toll Free Number - BULK SMS SHOP', NULL, '2026-06-16 20:06:42', '2026-06-16 20:06:42'),
(13, 'voice-call', 'Voice Call - BULK SMS SHOP', 'Voice Call - BULK SMS SHOP', NULL, '2026-06-16 20:08:09', '2026-06-16 20:08:09'),
(14, 'virtual-number', 'Virtual Number - BULK SMS SHOP', 'Virtual Number - BULK SMS SHOP', NULL, '2026-06-16 20:09:00', '2026-06-16 20:09:00'),
(15, 'rcs-business-messaging', 'RCS Business Messaging - BULK SMS SHOP', 'RCS Business Messaging - BULK SMS SHOP', NULL, '2026-06-16 20:11:10', '2026-06-16 20:11:10'),
(16, 'lead-generation-bfsi-cpa-cpl', 'Lead Generation BFSI CPA CPL - BULK SMS SHOP', 'Lead Generation BFSI CPA CPL - BULK SMS SHOP', NULL, '2026-06-16 20:11:59', '2026-06-16 20:11:59'),
(17, 'lead-generation', 'Cost Per Lead, Business Leads, Verified Leads - BULK SMS SHOP', 'Cost Per Lead, Business Leads, Verified Leads - BULK SMS SHOP', NULL, '2026-06-16 20:13:23', '2026-06-16 20:13:23'),
(18, 'dlt-guideline', 'DLT Guideline - BULK SMS SHOP', 'DLT Guideline - BULK SMS SHOP', NULL, '2026-06-16 20:14:33', '2026-06-16 20:14:33'),
(19, 'integrations', 'Integrations - BULK SMS SHOP', 'Integrations - BULK SMS SHOP', NULL, '2026-06-16 20:15:34', '2026-06-16 20:15:34'),
(20, 'smtp-mail', 'SMTP Mail - BULK SMS SHOP', 'SMTP Mail - BULK SMS SHOP', NULL, '2026-06-16 20:17:03', '2026-06-16 20:17:03'),
(21, 'whatsapp-business-api', 'WhatsApp Business API - BULK SMS SHOP', 'WhatsApp Business API - BULK SMS SHOP', NULL, '2026-06-16 20:21:20', '2026-06-16 20:22:08'),
(22, 'affiliate-campaigns', 'Affiliate Campaigns - BULK SMS SHOP', 'Affiliate Campaigns - BULK SMS SHOP', NULL, '2026-06-16 20:23:32', '2026-06-16 20:23:32'),
(23, 'qrcodes', 'QR Codes - BULK SMS SHOP', 'QR Codes - BULK SMS SHOP', NULL, '2026-06-16 20:24:39', '2026-06-16 20:24:39'),
(24, 'miss-call', 'Missed Call - BULK SMS SHOP', 'Missed Call - BULK SMS SHOP', NULL, '2026-06-16 20:25:38', '2026-06-16 20:25:38');

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `permissions`
--

CREATE TABLE `permissions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `guard_name` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `permissions`
--

INSERT INTO `permissions` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES
(2, 'manage_role', 'web', NULL, NULL),
(3, 'manage_permission', 'web', NULL, NULL),
(4, 'manage_user', 'web', NULL, NULL),
(5, 'manage_sales', 'web', NULL, NULL),
(6, 'manage_projects', 'web', NULL, NULL),
(2, 'manage_role', 'web', NULL, NULL),
(3, 'manage_permission', 'web', NULL, NULL),
(4, 'manage_user', 'web', NULL, NULL),
(5, 'manage_sales', 'web', NULL, NULL),
(6, 'manage_projects', 'web', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `roles`
--

CREATE TABLE `roles` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `guard_name` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `roles`
--

INSERT INTO `roles` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES
(1, 'Super Admin', 'web', NULL, NULL),
(2, 'Admin', 'web', NULL, NULL),
(3, 'Project Manager', 'web', NULL, NULL),
(4, 'Sales Manager', 'web', NULL, NULL),
(5, 'Member', 'web', NULL, NULL),
(1, 'Super Admin', 'web', NULL, NULL),
(2, 'Admin', 'web', NULL, NULL),
(3, 'Project Manager', 'web', NULL, NULL),
(4, 'Sales Manager', 'web', NULL, NULL),
(5, 'Member', 'web', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `role_has_permissions`
--

CREATE TABLE `role_has_permissions` (
  `permission_id` bigint(20) UNSIGNED NOT NULL,
  `role_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `role_has_permissions`
--

INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES
(4, 2),
(5, 2),
(5, 4),
(6, 2),
(6, 3),
(4, 2),
(5, 2),
(5, 4),
(6, 2),
(6, 3);

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

CREATE TABLE `settings` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `key` varchar(255) NOT NULL,
  `value` text DEFAULT NULL,
  `group` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `settings`
--

INSERT INTO `settings` (`id`, `key`, `value`, `group`, `created_at`, `updated_at`) VALUES
(1, 'mail_mailer', 'smtp', NULL, '2026-06-14 23:15:01', '2026-06-14 23:15:01'),
(2, 'mail_host', 'smtp.gmail.com', NULL, '2026-06-14 23:15:01', '2026-06-14 23:15:01'),
(3, 'mail_port', '587', NULL, '2026-06-14 23:15:01', '2026-06-14 23:15:01'),
(4, 'mail_username', 'ravi982134@gmail.com', NULL, '2026-06-14 23:15:01', '2026-06-14 23:15:01'),
(5, 'mail_password', 'qhvazcyulqaiknpv', NULL, '2026-06-14 23:15:01', '2026-06-14 23:15:01'),
(6, 'mail_encryption', 'tls', NULL, '2026-06-14 23:15:01', '2026-06-14 23:15:01'),
(7, 'mail_from_address', 'ravi982134@gmail.com', NULL, '2026-06-14 23:15:01', '2026-06-14 23:15:01'),
(8, 'mail_from_name', 'BULK SMS SHOP', NULL, '2026-06-14 23:15:01', '2026-06-17 04:57:35'),
(9, 'meta_title', NULL, NULL, '2026-06-15 05:45:07', '2026-06-15 05:45:07'),
(10, 'meta_description', NULL, NULL, '2026-06-15 05:45:07', '2026-06-15 05:45:07'),
(11, 'meta_keywords', NULL, NULL, '2026-06-15 05:45:07', '2026-06-15 05:45:07'),
(12, 'site_name', 'BULK SMS SHOP', NULL, '2026-06-17 03:48:46', '2026-06-17 03:50:39'),
(13, 'contact_email', 'info@bulksmsshop.in', NULL, '2026-06-17 03:48:46', '2026-06-17 03:50:39'),
(14, 'contact_phone', '+91-9810699052', NULL, '2026-06-17 03:48:46', '2026-06-17 07:07:39'),
(15, 'address', 'A-19A , 3rd Flr, Mayapuri Industrial Area,\r\nPh - II, Delhi 110064, INDIA', NULL, '2026-06-17 03:48:46', '2026-06-17 03:51:05'),
(16, 'footer_about', 'Everyday is a new day for us and we work really hard to satisfy our customers everywhere.', NULL, '2026-06-17 03:48:46', '2026-06-17 07:17:25'),
(17, 'copyright_text', '© 2026 G Tech Web Marketing. All Rights Reserved.', NULL, '2026-06-17 03:48:46', '2026-06-17 07:33:54'),
(18, 'facebook_url', 'https://www.facebook.com/gtechwebmarketing/', NULL, '2026-06-17 03:48:46', '2026-06-17 04:24:39'),
(19, 'instagram_url', 'https://www.instagram.com/gtechwebmarketing', NULL, '2026-06-17 03:48:46', '2026-06-17 04:24:39'),
(20, 'linkedin_url', 'https://www.linkedin.com/company/gtechwebmarketing/', NULL, '2026-06-17 03:48:46', '2026-06-17 04:24:39'),
(21, 'twitter_url', 'https://x.com/gtechweb123', NULL, '2026-06-17 03:48:46', '2026-06-17 04:24:39'),
(22, 'youtube_url', 'https://www.youtube.com/@gtechwebmarketing', NULL, '2026-06-17 03:48:46', '2026-06-17 04:24:39'),
(23, 'logo', 'settings/6Wy6XtIbVXO65TUDTxDawhv1YwQnVyVEnux99dMA.png', NULL, '2026-06-17 03:55:23', '2026-06-17 04:06:13'),
(24, 'favicon', 'settings/u3IQUbcDQGem38y4RkJPf3GhrpRMEozQ9vgusx0L.png', NULL, '2026-06-17 03:55:23', '2026-06-17 03:59:27'),
(25, 'stamp1', 'settings/stamps/YXjhW9R2RECzSzVXJyVQZLE7QoULclBeopW9pGxP.png', NULL, '2026-06-17 04:27:01', '2026-06-17 08:08:54'),
(26, 'stamp6', 'settings/stamps/qSCEqhPSzo9indpIs4OzobUgzvxNoFpYXdDHY5WG.png', NULL, '2026-06-17 04:41:30', '2026-06-17 04:47:00'),
(27, 'stamp2', 'settings/stamps/ahoavFSmrMw041Cb3yr4cvwJRhLaHsDQwQPSWffK.png', NULL, '2026-06-17 04:41:30', '2026-06-17 04:41:30'),
(28, 'stamp3', 'settings/stamps/OjJ8U0qn1XosgSUwVdsdf2RYdwXdVK58Ag0wmTKw.png', NULL, '2026-06-17 04:41:30', '2026-06-17 04:41:30'),
(29, 'stamp4', 'settings/stamps/arfAWnhz6j5qxxJf4n9xmmnowQJFiKCkIDTWlktw.png', NULL, '2026-06-17 04:41:30', '2026-06-17 04:41:30'),
(30, 'stamp5', 'settings/stamps/wzZcZJfN4P1C4asgBD7A8InTfhqhTUM9PfrYlwWp.png', NULL, '2026-06-17 04:41:30', '2026-06-17 04:41:30'),
(31, 'razorpay_key', 'rzp_test_SuOPCHwupVAzCH', NULL, '2026-06-18 10:35:31', '2026-06-18 10:35:31'),
(32, 'razorpay_secret', 'Jnf1K3IbJQqpKN5ZbgUY1asa', NULL, '2026-06-18 10:35:31', '2026-06-18 10:35:31'),
(33, 'currency', 'INR', NULL, '2026-06-18 10:35:31', '2026-06-18 10:35:31');

-- --------------------------------------------------------

--
-- Table structure for table `solo`
--

CREATE TABLE `solo` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `all_data` varchar(100) NOT NULL,
  `status` tinyint(4) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `phone_number` varchar(255) DEFAULT NULL,
  `company_name` varchar(255) DEFAULT NULL,
  `address` longtext DEFAULT NULL,
  `gst_no` varchar(255) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','customer') NOT NULL DEFAULT 'customer',
  `status` enum('active','inactive') NOT NULL DEFAULT 'active',
  `profile_pic` varchar(255) DEFAULT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `phone_number`, `company_name`, `address`, `gst_no`, `password`, `role`, `status`, `profile_pic`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Ravi kumar', 'admin@gmail.com', NULL, '9821345742', NULL, NULL, NULL, '$2y$12$ZotpC1spsK/eN1YsVI5VWOg7GHzdfsTuoNtpqwvbNC2Vj4koOM5z6', 'admin', 'active', 'profiles/yZTkCPbGb2Mvuqq8wh5Q0hRWpg18gwr6kwhP0hOT.jpg', NULL, '2026-06-06 03:46:35', '2026-06-14 12:16:41'),
(4, 'Ravi kumar', 'ravi@gmail.com', '2026-06-08 01:42:32', '9821345742', 'abc', 'dsfsf', NULL, '$2y$12$WjIP.05XEh.tn8dBN6cJe.MymnAPUkPzgNL8pXcwc/y9dN3F9RP8a', 'customer', 'active', NULL, NULL, '2026-06-08 01:42:27', '2026-06-08 01:42:32'),
(33, 'Abhishek kumar', 'abhijhr003@gmail.com', '2026-06-10 04:50:39', '8981150731', NULL, NULL, NULL, '$2y$12$U2/ThoXkcZ55BSCz9cBgJ.5rpQZoTBkn.ecD2dTMyqagtNag5YPLq', 'customer', 'active', NULL, NULL, '2026-06-10 04:50:39', '2026-06-10 04:50:39'),
(51, 'Ravi kumar', 'ravi395950@gmail.com', NULL, '9821345742', 'sfs', 'sfsf', NULL, '$2y$12$OUP0lGqsJeeFhFaaaftjM.Q1PfGdSEzcN3sVilxQMh.iCTK6bV8iu', 'customer', 'active', NULL, NULL, '2026-06-17 09:23:03', '2026-06-17 09:23:03'),
(52, 'Ravi kumar', 'ravi982134@gmail.com', NULL, '9821345742', 'fsf', 'sfs', 'SFS', '$2y$12$ctRYpVsrtRaLJH2pr8QpWuWKiPBOKRcldNdtMqAZado2lEMa/grgy', 'customer', 'active', NULL, 'EpFvYuF6QwuNUomDTvF3iM2vLp4D5khIoSsjhQ4SseARAxUw8IwrInpap14u', '2026-06-17 09:24:36', '2026-06-18 04:43:07');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `blogs`
--
ALTER TABLE `blogs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `blog_categories`
--
ALTER TABLE `blog_categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `blog_categories_slug_unique` (`slug`);

--
-- Indexes for table `blog_tag`
--
ALTER TABLE `blog_tag`
  ADD KEY `blogtags` (`blog_id`),
  ADD KEY `tags` (`tag_id`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `contact_forms`
--
ALTER TABLE `contact_forms`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `orders_order_number_unique` (`order_number`),
  ADD KEY `orders_user_id_foreign` (`user_id`);

--
-- Indexes for table `otps`
--
ALTER TABLE `otps`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `page_seos`
--
ALTER TABLE `page_seos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `page_seos_page_key_unique` (`page_key`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `settings_key_unique` (`key`);

--
-- Indexes for table `solo`
--
ALTER TABLE `solo`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `blog_categories`
--
ALTER TABLE `blog_categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `contact_forms`
--
ALTER TABLE `contact_forms`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `otps`
--
ALTER TABLE `otps`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `page_seos`
--
ALTER TABLE `page_seos`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `settings`
--
ALTER TABLE `settings`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `solo`
--
ALTER TABLE `solo`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=53;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
