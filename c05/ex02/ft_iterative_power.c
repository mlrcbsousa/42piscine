int	ft_iterative_power(int nb, int power)
{
	int	buffer;

	buffer = nb;
	if (power == 0)
		return (1);
	else if (power < 0)
		return (0);
	while (power > 1)
	{
		nb = nb * buffer;
		power--;
	}
	return (nb);
}
