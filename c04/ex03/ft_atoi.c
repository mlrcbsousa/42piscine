int	ft_atoi(char *str)
{
	int		sign;
	long long	number;

	while (*str == ' ' || (*str >= '\t' && *str <= '\r'))
		str++;
	sign = 1;
	while (*str == '-' || *str == '+')
	{
		if (*str == '-')
			sign = -sign;
		str++;
	}
	number = 0;
	while (*str >= '0' && *str <= '9')
	{
		number = 10 * number + (*str - '0');
		if (number > 2147483648LL)
			number = 2147483648LL;
		str++;
	}
	return ((int)(sign * number));
}
