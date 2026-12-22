int	ft_str_is_lowercase(char *str)
{
	int	is_lowercase;

	is_lowercase = 1;
	while (*str != '\0')
	{
		if (*str >= 'a' && *str <= 'z')
			str++;
		else
		{
			is_lowercase = 0;
			break ;
		}
	}
	return (is_lowercase);
}
