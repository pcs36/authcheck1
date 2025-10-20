-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Oct 20, 2025 at 02:22 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `api_server`
--

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `f_name` varchar(100) NOT NULL,
  `l_name` varchar(100) NOT NULL,
  `e_mail` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `is_deleted` int(1) NOT NULL DEFAULT 0 COMMENT '1=deleted, 0=not deleted',
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `f_name`, `l_name`, `e_mail`, `password`, `is_deleted`, `created_at`, `updated_at`) VALUES
(1, 'PRAT', 'l_name', 'p@g1.com', 'user.password', 0, '2025-09-30 11:12:35', '2025-09-30 11:12:35'),
(2, 'PRAT', 'l_name', 'p1@g.com', 'U2FsdGVkX19DS363iKe/S8iRKN7Jk39GA4L2/JGIA8k=', 0, '2025-09-30 12:40:41', '2025-09-30 12:40:41'),
(3, 'Pratap', 'Santra', 'p2@g.com', 'U2FsdGVkX1/CENpysUMIuJ5tnJKhjYAVwT4nwADx6Hc=', 0, '2025-10-05 13:33:08', '2025-10-05 13:33:08'),
(4, 'Pratap3', 'Santra3', 'p3@g.com', 'U2FsdGVkX1+8gAaKExS+WFxPTN4+FBnLeoUS8qiaUT4=', 0, '2025-10-05 13:47:38', '2025-10-05 13:47:38'),
(5, 'Pratap4', 'Santra4', 'p4@g.com', 'U2FsdGVkX1+4RZsg/7EqAPDUD42y6UtsOPp4z9Cv/Do=', 0, '2025-10-05 13:50:14', '2025-10-05 13:50:14'),
(6, 'Pratap', 'Santra', 'p5@g.com', 'U2FsdGVkX18PoVLWaUu4DM9j4ZPIqhOK05uqGb/nuVk=', 0, '2025-10-05 14:15:29', '2025-10-05 14:15:29'),
(7, 'Pratap', 'Santra', 'p22@g.com', 'U2FsdGVkX18SUhK7SgV1WMirjFDs8VAxUpxMQIdrqKw=', 0, '2025-10-05 15:42:21', '2025-10-05 15:42:21'),
(8, 'Pratap', 'Santra', 'p222@g.com', 'U2FsdGVkX19SqfEvDujqOMgSn9WqAIZVBtrWsTe9JHI=', 0, '2025-10-05 15:45:42', '2025-10-05 15:45:42'),
(9, 'PRAT', 'l_name', 'p1111@g.com', 'U2FsdGVkX1/k+ijweb5WEJJXkTNsdY6qZimlQOHquH4=', 0, '2025-10-07 07:06:24', '2025-10-07 07:06:24'),
(10, 'PRAT', 'l_name', 'p21111@g.com', 'U2FsdGVkX1/xFtffTLmU6cWyG54t1V4jjOhmMQN8AlY=', 0, '2025-10-07 07:08:33', '2025-10-07 07:08:33'),
(11, 'PRAT', 'l_name', 'p221111@g.com', 'U2FsdGVkX1/YBBInuW9pUWornMVUrFTzGWpf0dKqL88=', 0, '2025-10-07 07:14:58', '2025-10-07 07:14:58'),
(12, 'Pratap', 'Santra', 'p3111@g.com', 'U2FsdGVkX1+vrwIno4Xs7fyI36LSv/outeh/J0Pr6cY=', 0, '2025-10-07 07:15:55', '2025-10-07 07:15:55'),
(13, 'Pratap', 'Santra', 'p3332@g.com', 'U2FsdGVkX1+oXD4Uw/oH/x1HqBW8CnI0w7p6pq7/9Xg=', 0, '2025-10-07 07:17:15', '2025-10-07 07:17:15'),
(14, 'Pratap', 'Santra', 'p12122@g.com', 'U2FsdGVkX1946ApaB3Hk6IGymqcfevGGjmqv/E5Ymm0=', 0, '2025-10-08 12:11:34', '2025-10-08 12:11:34'),
(15, 'Pratap', 'Santra', 'p23331@g.com', 'U2FsdGVkX19jFjfkLC/mx7linefCFMBEo+c20Lsnxqo=', 0, '2025-10-08 12:57:13', '2025-10-08 12:57:13'),
(16, 'Pratap', 'Santra', 'p2@g.com', 'U2FsdGVkX1+J9Bdg0Zd1JxacdOg0qeeCP7xI2D+vWfg=', 0, '2025-10-08 13:04:13', '2025-10-08 13:04:13'),
(17, 'Pratap', 'Santra', 'p2@g.com', 'U2FsdGVkX1/naB3SLSiyqGUZfoUhB16eEaZYFt7U//s=', 0, '2025-10-08 13:04:43', '2025-10-08 13:04:43'),
(18, 'Pratap', 'Santra', 'p11q2@g.com', 'U2FsdGVkX1/GOsHL9btS4H96tzxxuqI5L9KDse8O/r8=', 0, '2025-10-08 13:11:04', '2025-10-08 13:11:04'),
(19, 'Pratap', 'Santra', 'p2@g.com', 'U2FsdGVkX19e/MtvrlV+nWgu7qZhlvL2qA37hW0x0Ds=', 0, '2025-10-10 15:25:52', '2025-10-10 15:25:52'),
(20, 'Pratap', 'Santra', 'p2@g.com', 'U2FsdGVkX18kpqddWBmNUtbE+f0jf2LGThGZj/oDYIg=', 0, '2025-10-10 15:27:52', '2025-10-10 15:27:52'),
(21, 'Pratap', 'Santra', 'p2@g.com', 'U2FsdGVkX1/39kiuYX3SgYd6w/10FeH3aG6wwDQEPl0=', 0, '2025-10-10 15:28:46', '2025-10-10 15:28:46'),
(22, 'Pratap', 'Santra', 'p4562@g.com', 'U2FsdGVkX1/q4TDoHZmmViBlugpaalImjXBrmZAcyu4=', 0, '2025-10-10 15:41:12', '2025-10-10 15:41:12'),
(23, 'Pratap', 'Santra', 'p456255@g.com', 'U2FsdGVkX1+cbyPfSoOtXBipeGdG0lU5w0zqQPi2pRQ=', 0, '2025-10-10 15:41:44', '2025-10-10 15:41:44'),
(24, 'Pratap', 'Santra', 'p45625512@g.com', 'U2FsdGVkX18VygEMIoygwmEgxaYTSAtzHXgkZzHAe4I=', 0, '2025-10-10 15:43:48', '2025-10-10 15:43:48'),
(25, 'Pratap', 'Santra', 'p45625323512@g.com', 'U2FsdGVkX1+lCutxhcA+iILImWmsQDBPt5hovy6oDf8=', 0, '2025-10-10 15:53:14', '2025-10-10 15:53:14'),
(26, 'Pratap', 'Santra', 'p4562532333512@g.com', 'U2FsdGVkX182keYPAOR1Fyuy6BMOMDwxUfF42GdxAzo=', 0, '2025-10-10 16:00:53', '2025-10-10 16:00:53');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
