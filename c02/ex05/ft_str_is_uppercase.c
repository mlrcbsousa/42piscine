int	ft_str_is_uppercase(char *str)
{
	int	is_uppercase;

	is_uppercase = 1;
	while (*str != '\0')
	{
		if (*str >= 'A' && *str <= 'Z')
			str++;
		else
		{
			is_uppercase = 0;
			break ;
		}
	}
	return (is_uppercase);
}
