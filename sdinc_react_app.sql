-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3307
-- Generation Time: Jun 23, 2026 at 09:37 AM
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
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `category_id` bigint(20) UNSIGNED NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `description` longtext NOT NULL,
  `status` tinyint(1) NOT NULL DEFAULT 1,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `blogs`
--

INSERT INTO `blogs` (`id`, `title`, `slug`, `category_id`, `image`, `description`, `status`, `meta_title`, `meta_description`, `deleted_at`, `created_at`, `updated_at`) VALUES
(1, 'Use And Process Of Bulk SMS API', 'fsfsfs', 3, 'blogs/Is04Ly774linXfdn3K5AR2hFfl6AlJZVAgBhcNyt.png', '<p>Integrate Bulk SMS APIs into your applications quickly and efficiently.</p><p><br></p><p>Copy our API coding and paste it into your application to start sending SMS.</p><p>API integration allows developers to automate SMS notifications, OTPs, alerts and transactional communications.</p><p><br></p><h2><strong>Why Use SMS API?</strong></h2><ul><li>Easy Integration</li><li>Real-time Delivery</li><li>Secure Communication</li><li>Developer Friendly</li></ul><p><br></p><p><br></p>', 1, 'Use And Process Of Bulk SMS API', 'Use And Process Of Bulk SMS API', '2026-06-20 07:25:35', '2026-06-20 05:26:41', '2026-06-20 07:25:35'),
(2, 'Which Bulk SMS Software is Easy to Use', 'which-bulk-sms-software-is-easy-to-use', 3, 'blogs/FHk3TGHM9bxjxvO81RT7CvEimUyLoubypG2VmWsc.png', '<p><span style=\"background-color: rgb(249, 250, 251); color: rgb(55, 65, 81);\">Bulk SMS software enables users to send SMS directly from Excel sheets with ease.</span></p><p><br></p><p>Bulk SMS software enables you to send SMS directly from your Excel sheet without uploading files anywhere.</p><p>Our Bulk SMS software is lightweight, easy to use and saves system resources. It works as a Microsoft Excel Plug-in and allows personalized messaging.</p><p><br></p><h2><strong>Key Features</strong></h2><ul><li>Excel Integration</li><li>Bulk SMS Sending</li><li>Personalized Messages</li><li>No Duplicate Numbers</li><li>Fast Delivery</li></ul><p><br></p>', 1, 'Which Bulk SMS Software is Easy to Use', 'Which Bulk SMS Software is Easy to Use', NULL, '2026-06-20 06:16:36', '2026-06-20 06:16:36'),
(3, 'Use And Process Of Bulk SMS API', 'use-and-process-of-bulk-sms-api', 3, 'blogs/ZOZhr3s0ENo2VRqMQsYXPem3vh4F1ezO6Vd71S0b.png', '<p><span style=\"background-color: rgb(249, 250, 251); color: rgb(55, 65, 81);\">Integrate Bulk SMS APIs into your applications quickly and efficiently.</span></p><p><br></p><p>Copy our API coding and paste it into your application to start sending SMS.</p><p>API integration allows developers to automate SMS notifications, OTPs, alerts and transactional communications.</p><p><br></p><h2><strong>Why Use SMS API?</strong></h2><ul><li>Easy Integration</li><li>Real-time Delivery</li><li>Secure Communication</li><li>Developer Friendly</li></ul><p><br></p>', 1, 'Use And Process Of Bulk SMS API', 'Use And Process Of Bulk SMS API', NULL, '2026-06-20 06:17:46', '2026-06-20 06:17:46'),
(4, 'Bulk SMS Reseller', 'bulk-sms-reseller', 3, 'blogs/rc2OPcONOfXtv6UmJMkje1suA0yZJw279WT32Bxj.png', '<p><span style=\"color: rgb(55, 65, 81); background-color: rgb(249, 250, 251);\">Become a Bulk SMS partner and grow your business with zero investment.</span></p><p><br></p><p>Bulk SMS Shop invites individuals to join us as business partners.</p><p>We provide high-quality SMS services, dedicated account managers and excellent profit opportunities for resellers.</p><p><br></p><h2><strong>Reseller Benefits</strong></h2><ul><li>Zero Investment</li><li>Dedicated Support</li><li>Recurring Revenue</li><li>Business Growth Opportunities</li></ul>', 1, 'Bulk SMS Reseller', 'Bulk SMS Reseller', NULL, '2026-06-20 06:19:07', '2026-06-20 06:25:44');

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

--
-- Dumping data for table `blog_categories`
--

INSERT INTO `blog_categories` (`id`, `name`, `slug`, `description`, `meta_title`, `meta_description`, `status`, `created_at`, `updated_at`, `deleted_at`) VALUES
(3, 'Bulk SMS', 'bulk-sms', NULL, 'Bulk SMS', 'Bulk SMS', 1, '2026-06-19 04:56:10', '2026-06-19 04:56:10', NULL);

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
('bulk-sms-shop-cache-settings', 'a:33:{s:11:\"mail_mailer\";s:4:\"smtp\";s:9:\"mail_host\";s:14:\"smtp.gmail.com\";s:9:\"mail_port\";s:3:\"587\";s:13:\"mail_username\";s:20:\"ravi982134@gmail.com\";s:13:\"mail_password\";s:16:\"qhvazcyulqaiknpv\";s:15:\"mail_encryption\";s:3:\"tls\";s:17:\"mail_from_address\";s:20:\"ravi982134@gmail.com\";s:14:\"mail_from_name\";s:13:\"BULK SMS SHOP\";s:10:\"meta_title\";N;s:16:\"meta_description\";N;s:13:\"meta_keywords\";N;s:9:\"site_name\";s:13:\"BULK SMS SHOP\";s:13:\"contact_email\";s:19:\"info@bulksmsshop.in\";s:13:\"contact_phone\";s:14:\"+91-9810699052\";s:7:\"address\";s:72:\"A-19A , 3rd Flr, Mayapuri Industrial Area,\r\nPh - II, Delhi 110064, INDIA\";s:12:\"footer_about\";s:89:\"Everyday is a new day for us and we work really hard to satisfy our customers everywhere.\";s:14:\"copyright_text\";s:50:\"© 2026 G Tech Web Marketing. All Rights Reserved.\";s:12:\"facebook_url\";s:43:\"https://www.facebook.com/gtechwebmarketing/\";s:13:\"instagram_url\";s:43:\"https://www.instagram.com/gtechwebmarketing\";s:12:\"linkedin_url\";s:51:\"https://www.linkedin.com/company/gtechwebmarketing/\";s:11:\"twitter_url\";s:25:\"https://x.com/gtechweb123\";s:11:\"youtube_url\";s:42:\"https://www.youtube.com/@gtechwebmarketing\";s:4:\"logo\";s:53:\"settings/6Wy6XtIbVXO65TUDTxDawhv1YwQnVyVEnux99dMA.png\";s:7:\"favicon\";s:53:\"settings/u3IQUbcDQGem38y4RkJPf3GhrpRMEozQ9vgusx0L.png\";s:6:\"stamp1\";s:60:\"settings/stamps/YXjhW9R2RECzSzVXJyVQZLE7QoULclBeopW9pGxP.png\";s:6:\"stamp6\";s:60:\"settings/stamps/qSCEqhPSzo9indpIs4OzobUgzvxNoFpYXdDHY5WG.png\";s:6:\"stamp2\";s:60:\"settings/stamps/ahoavFSmrMw041Cb3yr4cvwJRhLaHsDQwQPSWffK.png\";s:6:\"stamp3\";s:60:\"settings/stamps/OjJ8U0qn1XosgSUwVdsdf2RYdwXdVK58Ag0wmTKw.png\";s:6:\"stamp4\";s:60:\"settings/stamps/arfAWnhz6j5qxxJf4n9xmmnowQJFiKCkIDTWlktw.png\";s:6:\"stamp5\";s:60:\"settings/stamps/wzZcZJfN4P1C4asgBD7A8InTfhqhTUM9PfrYlwWp.png\";s:12:\"razorpay_key\";s:23:\"rzp_test_SuOPCHwupVAzCH\";s:15:\"razorpay_secret\";s:24:\"Jnf1K3IbJQqpKN5ZbgUY1asa\";s:8:\"currency\";s:3:\"INR\";}', 2097560205);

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
-- Table structure for table `certifcations`
--

CREATE TABLE `certifcations` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `cert_name` varchar(255) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `certifcations`
--

INSERT INTO `certifcations` (`id`, `cert_name`, `image`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'cmmi level 5', 'certificates/AWMbc4jLbTIxdzmRkqAHNRdud1nJv68buCXvKVUh.jpg', '2026-06-23 05:32:42', '2026-06-23 05:34:53', NULL),
(2, 'ISO/IEC 27001', 'certificates/dLAlckQZQyMV83E9Wd0zbl6Sy8f47I6r4uUvcLQw.jpg', '2026-06-23 05:32:58', '2026-06-23 05:34:27', NULL),
(3, 'ISO 9001', 'certificates/8aEOUB1raKNlOgvuKqkAJ6O8OHdHgxNGcP731lwo.jpg', '2026-06-23 05:33:08', '2026-06-23 05:35:24', NULL);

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
(19, 'testing2', '9821345742', 'ravi982134@gmail.com', 'devloper', 'sfsf', 'Lead generation BFSI CPA / CPL', NULL, 'sfsf', '2026-06-17 05:37:42', '2026-06-17 05:37:42'),
(20, 'Ravi kumar', '9821345742', 'ravi982134@gmail.com', 'devloper', 'abc', 'Lead generation BFSI CPA / CPL', NULL, 'sfsf', '2026-06-22 07:55:07', '2026-06-22 07:55:07'),
(21, 'Ravi kumar', '9821345742', 'ravi982134@gmail.com', NULL, NULL, 'BFSI CPA / CPL', NULL, 'fsfs', '2026-06-22 11:44:26', '2026-06-22 11:44:26'),
(23, 'Ravi kumar', '9821345742', 'ravi982134@gmail.com', NULL, 'abc', '10000', NULL, NULL, '2026-06-22 12:15:10', '2026-06-22 12:15:10'),
(24, 'Yati', '8368769746', 'yatisinghal9@gmail.com', NULL, NULL, 'Promotional SMS', NULL, NULL, '2026-06-23 06:11:43', '2026-06-23 06:11:43');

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
(26, '2026_06_18_163253_create_blog_categories_table', 7),
(28, '2026_06_19_104613_create_blogs_table', 8),
(30, '2026_06_22_103334_create_certifcations_table', 9),
(31, '2026_06_23_103603_create_services_table', 10);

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
(3, 'ORD-20260608-6A266B60AC66F', 4, '10,000 SMS', 2124.00, 'paid', 'pay_Sz3APscO939RUV', NULL, NULL, '2026-06-08 01:42:32', '2026-06-08 01:42:32'),
(12, 'ORD-20260619-6A3524A7F337E', 52, '1000 SMS', 365.00, 'paid', 'pay_T3TAlaHixgmnHQ', NULL, NULL, '2026-06-19 11:14:47', '2026-06-19 11:14:47'),
(13, 'ORD-20260622-6A38DCE7C683C', 53, '1,00,000 SMS', 15340.00, 'paid', 'pay_T4aOcT1ZKDPbNP', NULL, NULL, '2026-06-22 06:57:43', '2026-06-22 06:57:43'),
(14, 'ORD-20260622-6A38E65F285B8', 52, '10,000 SMS', 2124.00, 'paid', 'pay_T4b5GQTnKOEUA8', NULL, NULL, '2026-06-22 07:38:07', '2026-06-22 07:38:07');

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
(15, 'chandan@gmail.com', '607208', '2026-06-10 22:50:42', '2026-06-10 22:38:29', '2026-06-10 22:40:42'),
(19, 'it2@bulksmsshop.in', '794070', '2026-06-22 07:01:42', '2026-06-22 06:51:42', '2026-06-22 06:51:42'),
(21, 'ravi395950@gmail.com', '448803', '2026-06-22 07:13:21', '2026-06-22 07:03:21', '2026-06-22 07:03:21'),
(22, 'social@bulksmsshop.in', '583701', '2026-06-22 10:32:04', '2026-06-22 10:22:04', '2026-06-22 10:22:04');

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
(1, 'home', 'Bulk SMS Provider in India | Fast & Affordable SMS Services', 'Grow your business with fast and affordable Bulk SMS services. Send Promotional SMS, Transactional SMS, OTP, WhatsApp API, RCS & Voice campaigns with 99.9% uptime.', NULL, '2026-06-15 05:59:21', '2026-06-22 06:11:48'),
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

--
-- Dumping data for table `password_reset_tokens`
--

INSERT INTO `password_reset_tokens` (`email`, `token`, `created_at`) VALUES
('ravi982134@gmail.com', '$2y$12$fvmPGlsdJkfzToIdZR352.pm2oUfJQCae8Zxryvv/n6.IMDULM.oW', '2026-06-22 07:28:12');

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
(2, 'mail_host', 'smtp.gmail.com', NULL, '2026-06-14 23:15:01', '2026-06-22 06:56:10'),
(3, 'mail_port', '587', NULL, '2026-06-14 23:15:01', '2026-06-22 06:56:10'),
(4, 'mail_username', 'ravi982134@gmail.com', NULL, '2026-06-14 23:15:01', '2026-06-22 06:56:10'),
(5, 'mail_password', 'qhvazcyulqaiknpv', NULL, '2026-06-14 23:15:01', '2026-06-22 06:56:10'),
(6, 'mail_encryption', 'tls', NULL, '2026-06-14 23:15:01', '2026-06-22 06:56:10'),
(7, 'mail_from_address', 'ravi982134@gmail.com', NULL, '2026-06-14 23:15:01', '2026-06-22 06:56:10'),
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
(52, 'Ravi kumar', 'ravi982134@gmail.com', NULL, '9821345742', 'fsf', 'sfs', 'SFS', '$2y$12$o382xq4x8qauWMDIbJns2eft26TRVz9ADNqoAY3ob5vhw1/m6fW/u', 'customer', 'active', NULL, 'UCOJf1SODcRLONl5MXd2fBb8wtHsBANtzXebKXdvY6KzShddl0zUtn4yrmBk', '2026-06-17 09:24:36', '2026-06-22 07:24:44'),
(53, 'soni', 'it2@bulksmsshop.in', NULL, '9369951079', 'gtehc', 'Ms 90, First Floor, MS Block, Nanak Pura, Hari Nagar, New Delhi, Delhi, 110064', NULL, '$2y$12$6saC3N.UqJCc46SSPbrcC.rEKwnWJ3/v1DDTZMPRsP7ZfqN2tdcDy', 'customer', 'active', 'profile-images/HRAxOXYaVfoaCzeewG1ofRuI69Ipe0wkPb52v22N.jpg', NULL, '2026-06-22 06:56:29', '2026-06-22 06:59:16'),
(54, 'soni', 'gtechsoni@gmail.com', '2026-06-22 07:05:31', '9369951079', NULL, NULL, NULL, '$2y$12$lbHBwxOSuE8Fa/Ul98x0iuPgumJnRIbg5BVUvzlmHhBQD014mql.W', 'customer', 'active', NULL, 'kTMeVd2q1ryBRpbDXBo8Uh8cFRfu4n7qfGEehKkknrpXbXzIMAnSBcGRZMKF', '2026-06-22 07:05:31', '2026-06-22 07:09:16');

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
-- Indexes for table `certifcations`
--
ALTER TABLE `certifcations`
  ADD PRIMARY KEY (`id`);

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
-- AUTO_INCREMENT for table `blogs`
--
ALTER TABLE `blogs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `blog_categories`
--
ALTER TABLE `blog_categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `certifcations`
--
ALTER TABLE `certifcations`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `contact_forms`
--
ALTER TABLE `contact_forms`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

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
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `otps`
--
ALTER TABLE `otps`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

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
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=55;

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
